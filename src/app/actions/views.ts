"use server";

import { Redis } from "@upstash/redis";
import { headers } from "next/headers";

const redis = Redis.fromEnv();
const VIEWS_KEY = "portfolio:views";
const VISITORS_KEY = "portfolio:visitors";

function getClientIp(headersList: Headers): string {
  return (
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headersList.get("x-real-ip") ||
    "unknown"
  );
}

export async function getViews(): Promise<number> {
  try {
    const headersList = await headers();
    const ip = getClientIp(headersList);

    if (ip !== "unknown") {
      await redis.sadd(VISITORS_KEY, ip);
    }

    const views = (await redis.get<number>(VIEWS_KEY)) ?? 0;
    return views;
  } catch {
    return 0;
  }
}

export async function incrementViews(): Promise<number> {
  try {
    const headersList = await headers();
    const ip = getClientIp(headersList);

    const views = await redis.incr(VIEWS_KEY);

    if (ip !== "unknown") {
      await redis.sadd(VISITORS_KEY, ip);
    }

    return views;
  } catch {
    return 0;
  }
}

export async function getUniqueVisitors(): Promise<number> {
  try {
    const count = await redis.scard(VISITORS_KEY);
    return count;
  } catch {
    return 0;
  }
}
