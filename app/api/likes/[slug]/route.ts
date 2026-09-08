import { Redis } from "@upstash/redis";
import { NextRequest } from "next/server";

const redis = Redis.fromEnv();

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const count = (await redis.get<number>(`likes:${slug}`)) ?? 0;
  return Response.json({ count });
}

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const count = await redis.incr(`likes:${slug}`);
  return Response.json({ count });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const current = (await redis.get<number>(`likes:${slug}`)) ?? 0;
  const count = current > 0 ? await redis.decr(`likes:${slug}`) : 0;
  return Response.json({ count: Math.max(0, count) });
}