import { Redis } from "@upstash/redis";
import { NextRequest } from "next/server";

const SLUG_REGEX = /^[a-z0-9-]+$/i;

function getRedis(): Redis | null {
  if (
    !process.env.UPSTASH_REDIS_REST_URL ||
    !process.env.UPSTASH_REDIS_REST_TOKEN
  ) {
    return null;
  }
  return Redis.fromEnv();
}

function isValidSlug(slug: string): boolean {
  return Boolean(slug) && slug.length <= 100 && SLUG_REGEX.test(slug);
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  if (!isValidSlug(slug)) {
    return Response.json({ error: "Invalid slug" }, { status: 400 });
  }

  const redis = getRedis();
  if (!redis) {
    return Response.json({ count: 0 });
  }

  try {
    const count = (await redis.get<number>(`likes:${slug}`)) ?? 0;
    return Response.json({ count });
  } catch {
    return Response.json({ count: 0 });
  }
}

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  if (!isValidSlug(slug)) {
    return Response.json({ error: "Invalid slug" }, { status: 400 });
  }

  const redis = getRedis();
  if (!redis) {
    return Response.json({ count: 0 });
  }

  try {
    const count = await redis.incr(`likes:${slug}`);
    return Response.json({ count });
  } catch {
    return Response.json({ count: 0 }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  if (!isValidSlug(slug)) {
    return Response.json({ error: "Invalid slug" }, { status: 400 });
  }

  const redis = getRedis();
  if (!redis) {
    return Response.json({ count: 0 });
  }

  try {
    const current = (await redis.get<number>(`likes:${slug}`)) ?? 0;
    const count = current > 0 ? await redis.decr(`likes:${slug}`) : 0;
    return Response.json({ count: Math.max(0, count) });
  } catch {
    return Response.json({ count: 0 }, { status: 500 });
  }
}
