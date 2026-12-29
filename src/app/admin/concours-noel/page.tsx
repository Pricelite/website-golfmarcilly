import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { isSuperAdmin } from "@/lib/admin-access";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { formatChristmasVoucherCode } from "@/lib/christmas-voucher-email";
import { redeemContestVoucher, sendContestVoucher } from "./actions";

export const metadata: Metadata = { title: "Concours de Noël", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const pageSize = 50;

export default async function ChristmasContestAdmin({ searchParams }: { searchParams: Promise<{ error?: string; page?: string; voucher?: string }> }) {
  if (!await isSuperAdmin()) redirect("/admin?next=/admin/concours-noel");
  const params = await searchParams;
  const page = params.page && /^[1-9]\d{0,3}$/.test(params.page) ? Number(params.page) : 1;
  const offset = (page - 1) * pageSize;
  const db = createSupabaseAdminClient();
  const [{ data: entries, error: entriesError }, { data: prizes, error: prizesError }, { data: registrations, count, error: registrationsError }] = await Promise.all([
    db.from("christmas_contest_2026_entries").select("id,played_at,first_name,last_name,phone,email,prize_slot,voucher_code,voucher_sent_at,redeemed_at").not("prize_slot", "is", null).order("played_at", { ascending: false }).limit(29),
    db.from("christmas_contest_2026_prizes").select("slot,label,awarded_to").order("slot"),
    db.from("christmas_contest_2026_entries").select("id,played_at,first_name,last_name,phone,email,prize_slot", { count: "exact" }).order("played_at", { ascending: false }).range(offset, offset + pageSize - 1),
  ]);
  if (entriesError || prizesError || registrationsError || !entries || !prizes || !registrations || count === null) return <section><h1 className="font-serif text-4xl">Concours de Noël</h1><p role="alert" className="mt-4">Les participations sont indisponibles. Vérifiez la migration de la base.</p></section>;
  const labels = new Map(prizes.map(prize => [prize.slot, prize.label]));
  const winners = entries.filter(entry => entry.prize_slot !== null);
  const pending = winners.filter(entry => !entry.voucher_sent_at && !entry.redeemed_at);

  return <section className="w-full">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Back-office</p>
    <h1 className="mt-2 font-serif text-4xl">Concours de Noël 2026</h1>
    <p className="mt-3 text-sm text-emerald-950/75">{count} {count === 1 ? "participation" : "participations"} · {winners.length} {winners.length === 1 ? "gagnant" : "gagnants"} · {prizes.length - winners.length} {prizes.length - winners.length === 1 ? "lot restant" : "lots restants"}.</p>
    <p className="mt-2 text-sm text-emerald-950/75">Les gagnants présentent leur bon et leur code à l’accueil. Chaque code ne peut valider qu’un seul retrait. Les lots sont valables jusqu’au 31 décembre 2027.</p>
    {params.error === "mail" ? <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-900">L’envoi a échoué. Le gain reste enregistré ; vous pouvez réessayer ou contacter le gagnant.</p> : null}
    {params.voucher === "redeemed" ? <p role="status" className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-950">Retrait enregistré. Ce code ne peut plus être utilisé.</p> : null}
    {params.voucher === "used" ? <p role="alert" className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-950">Ce bon a déjà été utilisé. Ne remettez pas un second lot.</p> : null}
    {params.voucher === "invalid" ? <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-900">Code inconnu ou invalide. Vérifiez le bon présenté.</p> : null}
    {params.voucher === "expired" ? <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-900">La validité des bons du concours de Noël 2026 a pris fin le 31 décembre 2027.</p> : null}
    {params.voucher === "error" ? <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-900">Vérification indisponible. Ne remettez pas le lot avant une nouvelle vérification.</p> : null}
    <form action={redeemContestVoucher} className="mt-6 rounded-2xl border border-emerald-950/10 bg-white p-5 sm:p-6">
      <h2 className="font-serif text-2xl">Valider un retrait à l’accueil</h2>
      <p className="mt-2 text-sm text-emerald-950/75">Saisissez et validez le code avant de remettre le lot. Un code déjà utilisé sera refusé.</p>
      <div className="mt-4 flex flex-wrap items-end gap-3">
        <label className="flex min-w-[220px] flex-1 flex-col gap-2 text-sm font-semibold text-emerald-950" htmlFor="voucher-code">Code du bon
          <input id="voucher-code" name="code" type="text" required autoComplete="off" placeholder="ABCD-1234-EF56" maxLength={20} className="min-h-11 rounded-lg border border-emerald-950/25 px-3 font-mono text-base uppercase tracking-wider focus-visible:outline-2 focus-visible:outline-emerald-700" />
        </label>
        <button type="submit" className="min-h-11 rounded-full bg-emerald-950 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Marquer comme retiré</button>
      </div>
    </form>
    {pending.length ? <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4"><h2 className="font-serif text-2xl">Bons à envoyer ({pending.length})</h2><p className="mt-1 text-sm">Les gagnants déjà enregistrés avant la mise à jour ont reçu l’ancien courriel sans code. Vérifiez d’abord si leur lot a déjà été remis, puis envoyez leur bon ci-dessous.</p></div> : null}
    <div className="mt-6 flex justify-end">
      <a href="/admin/concours-noel/telecharger" className="inline-flex min-h-11 items-center rounded-full bg-emerald-950 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Télécharger la liste des gagnants (CSV)</a>
    </div>
    <div className="mt-3 overflow-x-auto rounded-2xl border border-emerald-950/10 bg-white">
      <table className="w-full min-w-[1000px] text-left text-sm">
        <thead className="bg-emerald-50"><tr><th className="p-3">Date</th><th className="p-3">Gagnant</th><th className="p-3">Lot</th><th className="p-3">Coordonnées</th><th className="p-3">Code</th><th className="p-3">Bon envoyé</th><th className="p-3">Retrait</th></tr></thead>
        <tbody>{winners.map(entry => <tr key={entry.id} className="border-t border-emerald-950/10 align-top">
          <td className="p-3">{new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Paris" }).format(new Date(entry.played_at))}</td>
          <td className="p-3">{entry.first_name} {entry.last_name}</td>
          <td className="p-3">{labels.get(entry.prize_slot) ?? "Lot inconnu"}</td>
          <td className="p-3"><a className="underline" href={`mailto:${entry.email}`}>{entry.email}</a><br /><a className="underline" href={`tel:${entry.phone}`}>{entry.phone}</a></td>
          <td className="p-3 font-mono text-xs font-semibold tracking-wide">{entry.voucher_code ? formatChristmasVoucherCode(entry.voucher_code) : "—"}</td>
          <td className="p-3">{entry.voucher_sent_at ? "Envoyé" : entry.redeemed_at ? "Lot déjà retiré" : <form action={sendContestVoucher}><input type="hidden" name="id" value={entry.id} /><button type="submit" className="rounded-full border border-emerald-800 px-3 py-2 font-semibold text-emerald-900 hover:bg-emerald-50">Envoyer le bon</button></form>}</td>
          <td className="p-3">{entry.redeemed_at ? `Retiré le ${new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Paris" }).format(new Date(entry.redeemed_at))}` : "À retirer"}</td>
        </tr>)}</tbody>
      </table>
      {!winners.length ? <p className="p-4 text-sm">Aucun lot attribué pour le moment.</p> : null}
    </div>
    <h2 className="mt-10 font-serif text-3xl">Toutes les inscriptions</h2>
    <p className="mt-2 text-sm text-emerald-950/75">Participants gagnants et perdants, classés du plus récent au plus ancien. Cette liste est accessible uniquement à l’administrateur.</p>
    <div className="mt-5 overflow-x-auto rounded-2xl border border-emerald-950/10 bg-white">
      <table className="w-full min-w-[780px] text-left text-sm">
        <thead className="bg-emerald-50"><tr><th className="p-3">Date</th><th className="p-3">Prénom et nom</th><th className="p-3">Téléphone</th><th className="p-3">Adresse e-mail</th><th className="p-3">Résultat</th></tr></thead>
        <tbody>{registrations.map(entry => <tr key={entry.id} className="border-t border-emerald-950/10 align-top">
          <td className="p-3">{new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Paris" }).format(new Date(entry.played_at))}</td>
          <td className="p-3">{entry.first_name} {entry.last_name}</td>
          <td className="p-3"><a className="underline" href={`tel:${entry.phone}`}>{entry.phone}</a></td>
          <td className="p-3"><a className="underline" href={`mailto:${entry.email}`}>{entry.email}</a></td>
          <td className="p-3">{entry.prize_slot === null ? "Perdu" : `Gagné : ${labels.get(entry.prize_slot) ?? "lot inconnu"}`}</td>
        </tr>)}</tbody>
      </table>
      {!registrations.length ? <p className="p-4 text-sm">Aucune inscription sur cette page.</p> : null}
    </div>
    <nav aria-label="Pages des inscriptions" className="mt-5 flex items-center gap-4 text-sm">
      {page > 1 ? <Link className="font-semibold underline underline-offset-4" href={`/admin/concours-noel?page=${page - 1}`}>← Page précédente</Link> : null}
      <span>Page {page} sur {Math.max(1, Math.ceil(count / pageSize))}</span>
      {offset + pageSize < count ? <Link className="font-semibold underline underline-offset-4" href={`/admin/concours-noel?page=${page + 1}`}>Page suivante →</Link> : null}
    </nav>
  </section>;
}
