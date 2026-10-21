import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

import { PERSONA, chatConfig } from "@/config/Chat";
import { FACTS } from "@/lib/facts";

export const runtime = "nodejs";
export const maxDuration = 60;

const SYSTEM = `${PERSONA}\n\n${FACTS}`;

/* ------------------------------------------------------------- rate limit */

// ponytail: fixed 60s window, good enough for a portfolio. Swap for a sliding
// window (@upstash/ratelimit) only if someone actually starts hammering it.
let redis: Redis | null = null;
try {
  redis = Redis.fromEnv();
} catch {
  // no Upstash creds (local dev) — chat still works, just unmetered
}

if (!redis && process.env.NODE_ENV === "production") {
  // not fatal — the chat still works — but this should never be silent in prod,
  // since it means every rate limit below is a no-op and spend is uncapped.
  console.warn(
    "[chat] no Upstash Redis configured — rate limiting is disabled in production",
  );
}

const dayKey = () => Math.floor(Date.now() / 86_400_000);

async function overLimit(ip: string) {
  if (!redis || ip === "unknown") return false;
  try {
    const minuteKey = `chat:rl:${ip}:${Math.floor(Date.now() / 60_000)}`;
    const dayIpKey = `chat:rl:day:${ip}:${dayKey()}`;
    const daySiteKey = `chat:rl:day:site:${dayKey()}`;

    const [minuteHits, dayIpHits, daySiteHits] = await Promise.all([
      redis.incr(minuteKey),
      redis.incr(dayIpKey),
      redis.incr(daySiteKey),
    ]);

    // only set expiry on the first hit in each window, so repeat calls don't keep bumping it
    await Promise.all([
      minuteHits === 1 ? redis.expire(minuteKey, 90) : null,
      dayIpHits === 1 ? redis.expire(dayIpKey, 90_000) : null,
      daySiteHits === 1 ? redis.expire(daySiteKey, 90_000) : null,
    ]);

    return (
      minuteHits > chatConfig.rateLimit ||
      dayIpHits > chatConfig.rateLimitPerDay ||
      daySiteHits > chatConfig.siteRateLimitPerDay
    );
  } catch {
    return false; // Redis down shouldn't take the chat down with it
  }
}

/* ------------------------------------------------------------------ route */

type Turn = { role: "user" | "assistant"; content: string };

function clean(raw: unknown): Turn[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (m): m is Turn =>
        !!m &&
        typeof m.content === "string" &&
        m.content.trim().length > 0 &&
        (m.role === "user" || m.role === "assistant"),
    )
    .map((m) => ({
      role: m.role,
      content: m.content.slice(0, chatConfig.maxCharsPerMessage),
    }))
    .slice(-chatConfig.maxTurns);
}

export async function POST(request: NextRequest) {
  if (!process.env.GOOGLE_API_KEY) {
    return NextResponse.json({ error: "chat is not configured" }, { status: 503 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (await overLimit(ip)) {
    return NextResponse.json(
      { error: "slow down a sec — too many messages." },
      { status: 429 },
    );
  }

  const messages = clean((await request.json().catch(() => ({})))?.messages);
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "nothing to answer" }, { status: 400 });
  }

  // Gemini calls the assistant "model", and the history must open with a user
  // turn — slicing to the last N can leave a dangling model turn at the front.
  const contents = messages
    .slice(messages.findIndex((m) => m.role === "user"))
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

  const abort = new AbortController();
  const stream = await new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY,
  }).models.generateContentStream({
    model: chatConfig.model,
    contents,
    config: {
      systemInstruction: SYSTEM,
      maxOutputTokens: 1024,
      abortSignal: abort.signal,
      // no thinkingConfig: the flash-lite models reject thinkingBudget, and
      // they don't need it for a few sentences about someone's CV.
    },
  });

  return new Response(
    new ReadableStream<Uint8Array>({
      async start(controller) {
        const encode = new TextEncoder();
        let wrote = false;
        try {
          for await (const chunk of stream) {
            if (chunk.text) {
              wrote = true;
              controller.enqueue(encode.encode(chunk.text));
            }
          }
          if (!wrote) {
            controller.enqueue(
              encode.encode("hm, I've got nothing useful for that one. try another angle?"),
            );
          }
        } catch (err) {
          console.error("[chat]", err);
          controller.enqueue(
            encode.encode("\n\n(something broke on my end — try again?)"),
          );
        } finally {
          controller.close();
        }
      },
      cancel() {
        abort.abort();
      },
    }),
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Accel-Buffering": "no",
      },
    },
  );
}
