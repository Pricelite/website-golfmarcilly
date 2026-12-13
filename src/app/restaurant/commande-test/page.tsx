import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DemoCustomer } from "@/components/restaurant-order-demo/customer";
import { demoTables, isDemoTable } from "@/lib/restaurant-order-demo/catalog";

export const metadata: Metadata = { title: "Commande restaurant — démonstration", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function DemoOrderPage({ searchParams }: { searchParams: Promise<{ table?: string }> }) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { table } = await searchParams;
  if (table) {
    if (!isDemoTable(table)) notFound();
    return <DemoCustomer table={table} />;
  }
  return <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
    <p className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-950">DÉMONSTRATION — aucune vente réelle</p>
    <h1 className="mt-5 font-serif text-4xl text-emerald-950">Essayer la commande à table</h1>
    <p className="mt-4 text-emerald-900/80">Ouvrez l’écran de l’équipe sur un ordinateur, puis scannez l’un des QR codes avec un téléphone. Vous pouvez aussi ouvrir une table directement.</p>
    <Link href="/restaurant/commande-test/equipe" className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-emerald-900 px-6 py-3 font-semibold text-white">Voir l’écran de l’équipe et les QR codes</Link>
    <div className="mt-8 flex flex-wrap gap-3">{demoTables.map(value => <Link key={value} href={`/restaurant/commande-test?table=${value}`} className="inline-flex min-h-11 items-center rounded-xl border border-emerald-900 px-4 py-2 font-semibold text-emerald-950">Tester la table {value}</Link>)}</div>
    <p className="mt-8 text-sm text-emerald-900/70">Les articles sont fictifs, sans prix ni paiement. Rien n’est envoyé à NetGolf. Les commandes disparaissent au redémarrage du serveur local.</p>
  </div>;
}
