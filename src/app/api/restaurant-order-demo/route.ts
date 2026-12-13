import { NextResponse } from "next/server";
import { readJsonBody } from "@/lib/api/request-body";
import { consumeRateLimit, hasTrustedOrigin, parseClientIpFromHeaders } from "@/lib/security/request-guards";
import { isDemoTable, parseDemoItems } from "@/lib/restaurant-order-demo/catalog";
import { advanceDemoOrder, createDemoOrder, listDemoOrders } from "@/lib/restaurant-order-demo/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };
const unavailable = () => NextResponse.json({ error: "Démonstration indisponible." }, { status: 404, headers: noStore });
const invalid = () => NextResponse.json({ error: "Commande de test invalide." }, { status: 400, headers: noStore });

function allowedRequest(request: Request): boolean {
  const url = new URL(request.url);
  if (hasTrustedOrigin(request.headers, { fallbackHost: url.host })) return true;
  if (process.env.NODE_ENV !== "development" || request.headers.get("sec-fetch-site") === "cross-site") return false;
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  const host = request.headers.get("host");
  if (!origin || !host || !referer) return false;
  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.protocol === "http:" && parsedOrigin.host === host && new URL(referer).origin === origin;
  } catch {
    return false;
  }
}

export async function GET() {
  if (process.env.NODE_ENV !== "development") return unavailable();
  return NextResponse.json({ orders: listDemoOrders() }, { headers: noStore });
}

export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") return unavailable();
  if (!allowedRequest(request)) return NextResponse.json({ error: "Origine non autorisée." }, { status: 403, headers: noStore });
  const ip = parseClientIpFromHeaders(request.headers);
  const limit = await consumeRateLimit({ namespace: "restaurant-order-demo-create", identifier: ip, limit: 20, windowMs: 60_000 });
  if (!limit.allowed) return NextResponse.json({ error: "Trop de commandes de test. Réessayez dans une minute." }, { status: 429, headers: { ...noStore, "Retry-After": String(limit.retryAfterSeconds) } });

  const body = await readJsonBody<Record<string, unknown>>(request, 1_024);
  if (!body.ok) return invalid();
  const { requestId, table } = body.data;
  const items = parseDemoItems(body.data.items);
  if (typeof requestId !== "string" || !/^[a-zA-Z0-9-]{8,80}$/.test(requestId) || !isDemoTable(table) || !items) return invalid();
  const result = createDemoOrder(requestId, table, items);
  if (!result.ok) return NextResponse.json({ error: result.reason === "full" ? "La démonstration est pleine. Redémarrez le serveur local." : "Cette demande a déjà été utilisée pour une autre commande." }, { status: 409, headers: noStore });
  return NextResponse.json({ order: result.order, duplicate: result.duplicate }, { status: result.duplicate ? 200 : 201, headers: noStore });
}

export async function PATCH(request: Request) {
  if (process.env.NODE_ENV !== "development") return unavailable();
  if (!allowedRequest(request)) return NextResponse.json({ error: "Origine non autorisée." }, { status: 403, headers: noStore });
  const ip = parseClientIpFromHeaders(request.headers);
  const limit = await consumeRateLimit({ namespace: "restaurant-order-demo-update", identifier: ip, limit: 60, windowMs: 60_000 });
  if (!limit.allowed) return NextResponse.json({ error: "Trop de modifications. Réessayez dans une minute." }, { status: 429, headers: { ...noStore, "Retry-After": String(limit.retryAfterSeconds) } });

  const body = await readJsonBody<Record<string, unknown>>(request, 512);
  if (!body.ok || typeof body.data.id !== "string" || !/^[0-9a-f-]{36}$/i.test(body.data.id)) return invalid();
  const order = advanceDemoOrder(body.data.id);
  if (!order) return NextResponse.json({ error: "Commande de test introuvable ou déjà terminée." }, { status: 409, headers: noStore });
  return NextResponse.json({ order }, { headers: noStore });
}
