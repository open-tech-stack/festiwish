import { NextResponse } from "next/server";
import { claimCard, ID_RE, readCard } from "@/lib/server/blob-store";
import { clientIp, rateLimited } from "@/lib/server/rate-limit";

/** Appelé quand le destinataire touche le cadeau. 200 = tu peux l'ouvrir, 409 = déjà ouvert ailleurs. */
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!ID_RE.test(id)) return NextResponse.json({ error: "invalid_id" }, { status: 400 });
  if (rateLimited(`open:${clientIp(req)}`, 60, 10 * 60_000)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  const card = await readCard(id);
  if (!card) return NextResponse.json({ error: "not_found" }, { status: 404 });
  if (!card.u) return NextResponse.json({ ok: true });
  const first = await claimCard(id);
  return first ? NextResponse.json({ ok: true }) : NextResponse.json({ opened: true }, { status: 409 });
}
