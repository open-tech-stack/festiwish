import { after, NextResponse } from "next/server";
import config from "@/data/configuration.json";
import { blobConfigured, cleanupIfNeeded, saveUpload } from "@/lib/server/blob-store";
import { clientIp, rateLimited } from "@/lib/server/rate-limit";

const MAX_BYTES = config.limits.maxImageMB * 1024 * 1024;

/** Vérifie le vrai type du fichier (octets magiques) : on ne fait pas confiance au nom ni au Content-Type. */
function sniff(b: Uint8Array): { type: string; ext: string } | null {
  const ascii = (s: number, e: number) => String.fromCharCode(...Array.from(b.slice(s, e)));
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { type: "image/jpeg", ext: "jpg" };
  if (b[0] === 0x89 && ascii(1, 4) === "PNG") return { type: "image/png", ext: "png" };
  if (ascii(0, 4) === "GIF8") return { type: "image/gif", ext: "gif" };
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return { type: "image/webp", ext: "webp" };
  return null;
}

export async function POST(req: Request) {
  if (!blobConfigured()) return NextResponse.json({ error: "storage_unavailable" }, { status: 503 });
  if (rateLimited(`upload:${clientIp(req)}`, 12, 10 * 60_000)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BYTES + 100_000) return NextResponse.json({ error: "too_large" }, { status: 413 });

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "missing_file" }, { status: 400 });
  if (file.size === 0 || file.size > MAX_BYTES) return NextResponse.json({ error: "too_large" }, { status: 413 });

  const kind = sniff(new Uint8Array(await file.slice(0, 12).arrayBuffer()));
  if (!kind) return NextResponse.json({ error: "unsupported_type" }, { status: 415 });

  try {
    const url = await saveUpload(file, kind.ext, kind.type);
    after(() => cleanupIfNeeded().catch((e) => console.error("[blob] cleanup", e)));
    return NextResponse.json({ url });
  } catch (e) {
    console.error("[blob] upload", e);
    return NextResponse.json({ error: "storage_error" }, { status: 502 });
  }
}
