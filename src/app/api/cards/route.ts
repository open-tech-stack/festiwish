import { after, NextResponse } from "next/server";
import { payloadSchema } from "@/lib/share/payload";
import { blobConfigured, cleanupIfNeeded, saveCard } from "@/lib/server/blob-store";
import { clientIp, rateLimited } from "@/lib/server/rate-limit";

export async function POST(req: Request) {
  if (!blobConfigured()) return NextResponse.json({ error: "storage_unavailable" }, { status: 503 });
  if (rateLimited(`card:${clientIp(req)}`, 30, 10 * 60_000)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) return NextResponse.json({ error: "too_large" }, { status: 413 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const parsed = payloadSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "invalid_card" }, { status: 422 });

  try {
    const id = await saveCard(parsed.data);
    after(() => cleanupIfNeeded().catch((e) => console.error("[blob] cleanup", e)));
    return NextResponse.json({ id, url: `${new URL(req.url).origin}/c/${id}` });
  } catch (e) {
    console.error("[blob] saveCard", e);
    return NextResponse.json({ error: "storage_error" }, { status: 502 });
  }
}
