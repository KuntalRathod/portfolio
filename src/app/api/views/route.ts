import { Redis } from "@upstash/redis";
import { NextResponse, NextRequest } from "next/server";

const redis = Redis.fromEnv();
const VIEWS_KEY = "portfolio:views";
const VISITORS_KEY = "portfolio:visitors";

export async function GET() {
  try {
    const views = (await redis.get<number>(VIEWS_KEY)) ?? 0;
    return NextResponse.json({ views });
  } catch {
    return NextResponse.json({ views: 0 }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const views = await redis.incr(VIEWS_KEY);

    if (ip !== "unknown") {
      await redis.sadd(VISITORS_KEY, ip);
    }

    return NextResponse.json({ views });
  } catch {
    return NextResponse.json({ views: 0 }, { status: 500 });
  }
}
