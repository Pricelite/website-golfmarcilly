import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { isSuperAdmin } from "@/lib/admin-access";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { resendContestConfirmation } from "./actions";

export const metadata: Metadata = { title: "Concours de Noël", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function ChristmasContestAdmin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (!await isSuperAdmin()) redirect("/admin?next=/admin/concours-noel");
  const db = createSupabaseAdminClient();
  const [{ data: entries, error: entriesError }, { data: prizes, error: prizesError }, { count, error: countError }] = await Promise.all([
    db.from("christmas_contest_2026_entries").select("id,played_at,first_name,last_name,phone,email,prize_slot,confirmation_sent_at").not("prize_slot", "is", null).order("played_at", { ascending: false }).limit(29),
    db.from("christmas_contest_2026_prizes").select("slot,label,awarded_to").order("slot"),
    db.from("christmas_contest_2026_entries").select("id", { count: "exact", head: true }),
  ]);
  if (entriesError || prizesError || countError || !entries || !prizes || count === null) return <section><h1 className="font-serif text-4xl">Concours de Noël</h1><p role="alert" className="mt-4">Les participations sont indisponibles. Vérifiez la migration de la base.</p></section>;
  const labels = new Map(prizes.map(prize => [prize.slot, prize.label]));
  const winners = entries.filter(entry => entry.prize_slot !== null);
  const pending = winners.filter(entry => !entry.confirmation_sent_at);
  const params = await searchParams;

  return <section className="w-full">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Back-office</p>
    <h1 className="mt-2 font-serif text-4xl">Concours de Noël 2026</h1>
    <p className="mt-3 text-sm text-emerald-950/75">{count} {count === 1 ? "participation" : "participations"} · {winners.length} {winners.length === 1 ? "gagnant" : "gagnants"} · {prizes.length - winners.length} {prizes.length - winners.length === 1 ? "lot restant" : "lots restants"}.</p>
    <p className="mt-2 text-sm text-emerald-950/75">Les gagnants présentent leur courriel de confirmation à l’accueil. Les lots sont valables jusqu’au 31 décembre 2027.</p>
    {params.error === "mail" ? <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-900">L’envoi a échoué. Le gain reste enregistré ; vous pouvez réessayer ou contacter le gagnant.</p> : null}
    {pending.length ? <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4"><h2 className="font-serif text-2xl">Confirmations en attente ({pending.length})</h2><p className="mt-1 text-sm">Ces gagnants ont vu leur résultat, mais le courriel n’a pas été confirmé comme envoyé.</p></div> : null}
    <div className="mt-6 overflow-x-auto rounded-2xl border border-emerald-950/10 bg-white">
      <table className="w-full min-w-[780px] text-left text-sm">
        <thead className="bg-emerald-50"><tr><th className="p-3">Date</th><th className="p-3">Gagnant</th><th className="p-3">Lot</th><th className="p-3">Coordonnées</th><th className="p-3">Confirmation</th></tr></thead>
        <tbody>{winners.map(entry => <tr key={entry.id} className="border-t border-emerald-950/10 align-top">
          <td className="p-3">{new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Paris" }).format(new Date(entry.played_at))}</td>
          <td className="p-3">{entry.first_name} {entry.last_name}</td>
          <td className="p-3">{labels.get(entry.prize_slot) ?? "Lot inconnu"}</td>
          <td className="p-3"><a className="underline" href={`mailto:${entry.email}`}>{entry.email}</a><br /><a className="underline" href={`tel:${entry.phone}`}>{entry.phone}</a></td>
          <td className="p-3">{entry.confirmation_sent_at ? "Envoyée" : <form action={resendContestConfirmation}><input type="hidden" name="id" value={entry.id} /><button type="submit" className="rounded-full border border-emerald-800 px-3 py-2 font-semibold text-emerald-900">Envoyer la confirmation</button></form>}</td>
        </tr>)}</tbody>
      </table>
      {!winners.length ? <p className="p-4 text-sm">Aucun lot attribué pour le moment.</p> : null}
    </div>
  </section>;
}
