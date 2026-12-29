import { isSuperAdmin } from "@/lib/admin-access";
import { christmasWinnersCsv } from "@/lib/christmas-winners-csv";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(): Promise<Response> {
  if (!await isSuperAdmin()) return new Response("Accès refusé.", { status: 403 });

  const db = createSupabaseAdminClient();
  const [{ data: winners, error: winnersError }, { data: prizes, error: prizesError }] = await Promise.all([
    db.from("christmas_contest_2026_entries")
      .select("played_at,first_name,last_name,prize_slot,phone,email,voucher_code,voucher_sent_at,redeemed_at")
      .not("prize_slot", "is", null).order("played_at", { ascending: false }).limit(29),
    db.from("christmas_contest_2026_prizes").select("slot,label").order("slot"),
  ]);
  if (winnersError || prizesError || !winners || !prizes) {
    return new Response("La liste des gagnants est indisponible.", { status: 503, headers: { "Cache-Control": "no-store" } });
  }

  const csv = christmasWinnersCsv(winners.filter(winner => winner.prize_slot !== null), new Map(prizes.map(prize => [prize.slot, prize.label])));
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="gagnants-concours-noel-2026.csv"',
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
    },
  });
}
