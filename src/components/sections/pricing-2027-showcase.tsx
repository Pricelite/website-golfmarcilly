import Image from "next/image";
import Link from "next/link";

import type { PricingSection } from "@/data/pricing";
import { nonbreakingEuro } from "@/lib/nonbreaking-euro";

type ShowcaseProps = { sections: PricingSection[] };

export function Pricing2027Showcase({ sections }: ShowcaseProps) {
  const section = (id: string) => sections.find(item => item.id === id);
  const compact = section("abonnements");
  const fiveDays = section("abonnements-semaine");
  const sevenDays = section("abonnements-temps-plein");
  const highSeason = section("grand-parcours");
  const lowSeason = section("grand-parcours-basse-saison");
  const practice = section("practice");
  const secondClub = section("deuxieme-club");

  const membershipExamples = [
    { label: "Compact · 7 j/7", profile: compact?.rows[0].label, price: compact?.rows[0].values[0] },
    { label: "45 trous · 5 j/7", profile: fiveDays?.rows[0].label, price: fiveDays?.rows[0].values[0] },
    { label: "45 trous · 7 j/7", profile: sevenDays?.rows[4].label, price: sevenDays?.rows[4].values[0] },
  ];

  return (
    <section aria-labelledby="pricing-2027-title" className="bg-gradient-to-b from-[#e9f2dd] via-[#f7f4e9] to-[#f7f4e9] pb-10 sm:pb-14">
      <div className="relative isolate overflow-hidden bg-emerald-950 text-white">
        <Image src="/images/parcours/green-sous-les-chenes.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-950/95 via-emerald-950/75 to-emerald-950/35" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime-200">Golf de Marcilly · Tarifs 2027</p>
          <h1 id="pricing-2027-title" className="mt-4 max-w-4xl font-serif text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
            L’essentiel <span className="italic text-lime-200">2027</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm font-semibold uppercase tracking-[0.18em] text-stone-100 sm:text-base">Abonnements · Green fees · Practice · Locations</p>
          <p className="mt-5 max-w-xl text-base leading-7 text-stone-100">Choisissez votre façon de jouer, puis retrouvez tous les tarifs détaillés selon la saison, votre profil et l’heure de départ.</p>
          <Link href="#tous-les-tarifs" className="mt-7 inline-flex min-h-11 items-center rounded-full bg-lime-200 px-5 py-3 text-sm font-bold text-emerald-950 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Voir toutes les grilles <span aria-hidden="true" className="ml-2">↗</span>
          </Link>
        </div>
      </div>

      <div className="relative mx-auto -mt-7 grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <article className="overflow-hidden rounded-[28px] border border-emerald-950/10 bg-white shadow-lg shadow-emerald-950/10">
          <div className="bg-emerald-950 px-6 py-5 text-white sm:px-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-200">Jouer toute l’année</p>
            <h2 className="mt-1 font-serif text-3xl">Abonnements 2027</h2>
          </div>
          <div className="divide-y divide-emerald-950/10 px-6 sm:px-7">
            {membershipExamples.map(item => (
              <div key={item.label} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4">
                <div>
                  <h3 className="font-semibold text-emerald-950">{item.label}</h3>
                  <p className="mt-0.5 text-xs text-emerald-950/65">Exemple : {item.profile}</p>
                </div>
                <strong className="rounded-2xl bg-lime-200 px-4 py-2 text-lg text-emerald-950">{nonbreakingEuro(item.price ?? "")}</strong>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-950/10 bg-[#f7f4e9] px-6 py-4 text-sm sm:px-7">
            <p className="text-emerald-950/70">Tarifs selon l’âge et la formule. * Remise pour paiement comptant.</p>
            <a href="#abonnements" className="font-semibold text-emerald-900 underline underline-offset-4">Comparer les formules</a>
          </div>
        </article>

        <article className="overflow-hidden rounded-[28px] border border-emerald-950/10 bg-white shadow-lg shadow-emerald-950/10">
          <div className="bg-emerald-950 px-6 py-5 text-white sm:px-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-200">Grand Parcours</p>
            <h2 className="mt-1 font-serif text-3xl">Green fees 2027</h2>
          </div>
          <div className="grid gap-3 p-6 sm:grid-cols-2 sm:p-7">
            <div className="rounded-2xl bg-[#e9f2dd] p-5">
              <p className="text-sm font-bold text-emerald-950">Haute saison</p>
              <p className="mt-1 text-xs text-emerald-950/70">1er mars – 31 octobre</p>
              <p className="mt-5 font-serif text-2xl text-emerald-950">de {nonbreakingEuro(highSeason?.rows.at(-1)?.values[0] ?? "")} à {nonbreakingEuro(highSeason?.rows[1]?.values[3] ?? "")}</p>
            </div>
            <div className="rounded-2xl bg-[#e9f2dd] p-5">
              <p className="text-sm font-bold text-emerald-950">Basse saison</p>
              <p className="mt-1 text-xs text-emerald-950/70">1er novembre – 28 février</p>
              <p className="mt-5 font-serif text-2xl text-emerald-950">de {nonbreakingEuro(lowSeason?.rows.at(-1)?.values[0] ?? "")} à {nonbreakingEuro(lowSeason?.rows[0]?.values[3] ?? "")}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-950/10 bg-[#f7f4e9] px-6 py-4 text-sm sm:px-7">
            <p className="text-emerald-950/70">Joueurs extérieurs · 9 ou 18 trous. Prix selon le jour et l’heure.</p>
            <a href="#grand-parcours" className="font-semibold text-emerald-900 underline underline-offset-4">Voir les horaires</a>
          </div>
        </article>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-emerald-950 px-6 py-6 text-white sm:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl">Un parcours pour chaque envie</h2>
          <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Découverte & Footgolf", href: "#green-fees" },
              { label: "Kaleka off course", href: "#kaleka" },
              { label: "Carnets de green fees", href: "#carnets-green-fees" },
              { label: "Practice & locations", href: "#practice" },
            ].map(item => (
              <a key={item.href} href={item.href} className="flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 font-semibold transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-200">
                {item.label}<span aria-hidden="true" className="text-lime-200">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-5 px-4 pt-5 sm:px-6 lg:grid-cols-3 lg:px-8">
        <article className="rounded-[28px] border border-emerald-950/10 bg-white p-6 shadow-sm sm:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Practice</p>
          <h2 className="mt-2 font-serif text-2xl text-emerald-950">L’entraînement à votre rythme</h2>
          <p className="mt-4 text-sm leading-6 text-emerald-950/75">2 seaux de balles : <strong className="text-emerald-950">{nonbreakingEuro(practice?.rows[0]?.values[0] ?? "")}</strong> pour les visiteurs, <strong className="text-emerald-950">{nonbreakingEuro(practice?.rows[0]?.values[1] ?? "")}</strong> pour les abonnés.</p>
          <a href="#practice" className="mt-5 inline-block text-sm font-semibold text-emerald-900 underline underline-offset-4">Voir les cartes de seaux</a>
        </article>
        <article className="rounded-[28px] border border-emerald-950/10 bg-white p-6 shadow-sm sm:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Équipements</p>
          <h2 className="mt-2 font-serif text-2xl text-emerald-950">Tout pour jouer sur place</h2>
          <p className="mt-4 text-sm leading-6 text-emerald-950/75">Chariots, clubs, séries et voiturettes : retrouvez les tarifs de location et les horaires applicables.</p>
          <a href="#location" className="mt-5 inline-block text-sm font-semibold text-emerald-900 underline underline-offset-4">Voir les locations</a>
        </article>
        <article className="rounded-[28px] border border-emerald-950/10 bg-white p-6 shadow-sm sm:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Offre deuxième club</p>
          <h2 className="mt-2 font-serif text-2xl text-emerald-950">Une autre façon d’adhérer</h2>
          <p className="mt-4 text-sm leading-6 text-emerald-950/75">{nonbreakingEuro(secondClub?.rows[0]?.values[0] ?? "")} en individuel · {nonbreakingEuro(secondClub?.rows[1]?.values[0] ?? "")} en couple.</p>
          <a href="#deuxieme-club" className="mt-5 inline-block text-sm font-semibold text-emerald-900 underline underline-offset-4">Voir les conditions</a>
        </article>
      </div>
    </section>
  );
}
