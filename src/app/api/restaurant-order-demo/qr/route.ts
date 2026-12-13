import QRCode from "qrcode";
import { isDemoTable } from "@/lib/restaurant-order-demo/catalog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function localOrigin(host: string | null): string | null {
  if (!host || !/^[a-zA-Z0-9.:[\]-]+$/.test(host)) return null;
  try {
    const url = new URL(`http://${host}`);
    const name = url.hostname.replace(/^\[|\]$/g, "");
    const parts = name.split(".").map(Number);
    const privateIp = parts.length === 4 && parts.every(part => Number.isInteger(part) && part >= 0 && part <= 255) &&
      (parts[0] === 10 || (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) || (parts[0] === 192 && parts[1] === 168));
    if (url.host !== host || !(name === "localhost" || name === "127.0.0.1" || name === "::1" || privateIp)) return null;
    return url.origin;
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 });
  const url = new URL(request.url);
  const table = url.searchParams.get("table");
  if (!isDemoTable(table)) return new Response(null, { status: 400 });
  const origin = localOrigin(request.headers.get("host"));
  if (!origin) return new Response(null, { status: 400 });
  const target = new URL("/restaurant/commande-test", origin);
  target.searchParams.set("table", table);
  const svg = await QRCode.toString(target.toString(), { type: "svg", width: 240, margin: 2, errorCorrectionLevel: "M" });
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}
