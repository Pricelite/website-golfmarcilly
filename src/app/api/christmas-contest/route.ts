import { NextResponse } from "next/server";

import { readJsonBody } from "@/lib/api/request-body";
import { parseContestInput, playChristmasContest } from "@/lib/christmas-contest";
import { christmasContestIsOpen } from "@/data/christmas-contest";
import { consumeRateLimit, hasTrustedOrigin, parseClientIpFromHeaders } from "@/lib/security/request-guards";

export const runtime = "nodejs";

const noStore = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  if (process.env.PREVIEW_MODE === "true") return NextResponse.json({ error: "Concours indisponible en préversion." }, { status: 503, headers: noStore });
  if (!hasTrustedOrigin(request.headers, { fallbackHost: new URL(request.url).host, allowVercelPreview: true }))
    return NextResponse.json({ error: "Origine non autorisée." }, { status: 403, headers: noStore });
  if (!christmasContestIsOpen(Date.now()))
    return NextResponse.json({ outcome: "closed" }, { status: 410, headers: noStore });

  const limit = await consumeRateLimit({
    namespace: "christmas-contest-2026", identifier: parseClientIpFromHeaders(request.headers),
    limit: 8, windowMs: 10 * 60_000,
  });
  if (!limit.allowed) return NextResponse.json(
    { error: limit.unavailable ? "Concours momentanément indisponible." : "Trop de tentatives. Réessayez plus tard." },
    { status: limit.unavailable ? 503 : 429, headers: { ...noStore, "Retry-After": String(limit.retryAfterSeconds) } },
  );

  const body = await readJsonBody<Record<string, unknown>>(request);
  if (!body.ok) return NextResponse.json({ error: "Données invalides." }, { status: body.tooLarge ? 413 : 400, headers: noStore });
  const input = parseContestInput(body.data);
  if (!input) return NextResponse.json({ error: "Vérifiez les coordonnées et les règles du concours." }, { status: 400, headers: noStore });

  try {
    const result = await playChristmasContest(input);
    return NextResponse.json(result, { status: result.outcome === "already_played" ? 409 : result.outcome === "closed" ? 410 : 200, headers: noStore });
  } catch {
    return NextResponse.json({ error: "Le concours est momentanément indisponible. Réessayez plus tard." }, { status: 503, headers: noStore });
  }
}
