import Image from "next/image";
import Link from "next/link";

import type { PricingSection } from "@/data/pricing";
import { passLiberte2027 } from "@/data/pricing-2027";
import { siteConfig } from "@/data/site";
import { nonbreakingEuro } from "@/lib/nonbreaking-euro";

type ShowcaseProps = { sections: PricingSection[] };

export function Pricing2027Showcase({ sections }: ShowcaseProps) {
  const section = (id: string) => sections.find(item => item.id === id);
  const compact = section("abonnements");
  const fiveDays = section("abonnements-semaine");
  const sevenDays = section("abonnements-temps-plein");
  const discovery = section("green-fees");
  const kaleka = section("kaleka");
  const highSeason = section("grand-parcours");
  const lowSeason = section("grand-parcours-basse-saison");
  const practice = section("practice");
  const secondClub = section("deuxieme-club");

  const membershipExamples = [
    { label: "Compact · 7 j/7", profile: compact?.rows[0].label, price: compact?.rows[0].values[0] },
    { label: "45 trous · 5 j/7", profile: fiveDays?.rows[0].label, price: fiveDays?.rows[0].values[0] },
    { label: "45 trous · 7 j/7", profile: sevenDays?.rows[4].label, price: sevenDays?.rows[4].values[0] },
  ];
  const visitorExamples = [
    { label: "Découverte · 9 trous", price: discovery?.rows[0].values[0] },
    { label: "Footgolf · 9 trous", price: discovery?.rows[1].values[0] },
    { label: "Kaleka off course · 9 trous", price: kaleka?.rows[0].values[0] },
    { label: "Kaleka off course · 18 trous", price: kaleka?.rows[0].values[1] },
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
          <p className="mt-5 max-w-2xl text-sm font-semibold uppercase tracking-[0.18em] text-stone-100 sm:text-base">Découverte · Kaleka · Green fees · Abonnements</p>
          <p className="mt-5 max-w-xl text-base leading-7 text-stone-100">Découvrez en un coup d’œil les tarifs pour débuter, jouer en visiteur ou profiter du golf toute l’année.</p>
          <Link href="/contact#reservation" className="mt-7 inline-flex min-h-11 items-center rounded-full bg-lime-200 px-5 py-3 text-sm font-bold text-emerald-950 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Besoin d’un conseil ? <span aria-hidden="true" className="ml-2">↗</span>
          </Link>
        </div>
      </div>

      <div className="relative mx-auto -mt-7 grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <article className="overflow-hidden rounded-[28px] border border-emerald-950/10 bg-white shadow-lg shadow-emerald-950/10">
          <div className="bg-emerald-950 px-6 py-5 text-white sm:px-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-200">Visiteurs et débutants</p>
            <h2 className="mt-1 font-serif text-3xl">Découverte & Kaleka</h2>
          </div>
          <div className="divide-y divide-emerald-950/10 px-6 sm:px-7">
            {visitorExamples.map(item => (
              <div key={item.label} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4">
                <h3 className="font-semibold text-emerald-950">{item.label}</h3>
                <strong className="rounded-2xl bg-lime-200 px-4 py-2 text-lg text-emerald-950">{nonbreakingEuro(item.price ?? "")}</strong>
              </div>
            ))}
          </div>
          <div className="border-t border-emerald-950/10 bg-[#f7f4e9] px-6 py-4 text-sm sm:px-7">
            <p className="text-emerald-950/70">Parcours découverte, Footgolf et Kaleka off course.</p>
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
          <div className="border-t border-emerald-950/10 bg-[#f7f4e9] px-6 py-4 text-sm sm:px-7">
            <p className="text-emerald-950/70">Joueurs extérieurs · 9 ou 18 trous. Prix selon le jour et l’heure. Licence de golf obligatoire.</p>
          </div>
        </article>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        <article className="overflow-hidden rounded-[28px] border border-emerald-950/10 bg-white shadow-lg shadow-emerald-950/10">
          <div className="bg-emerald-950 px-6 py-5 text-white sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-200">Jouer toute l’année</p>
            <h2 className="mt-1 font-serif text-3xl">Abonnements 2027</h2>
          </div>
          <div className="grid divide-y divide-emerald-950/10 px-6 sm:px-8 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {membershipExamples.map(item => (
              <div key={item.label} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4 lg:px-4 lg:first:pl-0 lg:last:pr-0">
                <div>
                  <h3 className="font-semibold text-emerald-950">{item.label}</h3>
                  <p className="mt-0.5 text-xs text-emerald-950/65">Exemple : {item.profile}</p>
                </div>
                <strong className="rounded-2xl bg-lime-200 px-4 py-2 text-lg text-emerald-950">{nonbreakingEuro(item.price ?? "")}</strong>
              </div>
            ))}
          </div>
          <div className="border-t border-emerald-950/10 bg-[#f7f4e9] px-6 py-4 text-sm sm:px-8">
            <p className="text-emerald-950/70">Tarifs selon l’âge et la formule. * Remise pour paiement comptant.</p>
          </div>
        </article>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        <article className="relative overflow-hidden rounded-[28px] bg-emerald-950 px-6 py-7 text-white shadow-lg shadow-emerald-950/10 sm:px-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-lime-200/10 blur-2xl" aria-hidden="true" />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime-200">Nouveauté 2027</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl">Pass Liberté</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-100 sm:text-base">45 trous : jouez sur l’ensemble des parcours, à votre rythme.</p>
            <p className="mt-4 text-sm font-semibold text-lime-100">{passLiberte2027.includedGreenFees} green fees inclus · Puis {passLiberte2027.greenFeeDiscount} sur tous vos green fees ({passLiberte2027.discountCourses}).</p>
          </div>
          <strong className="relative mt-6 inline-block shrink-0 rounded-2xl bg-lime-200 px-6 py-3 text-3xl text-emerald-950 lg:mt-0">{passLiberte2027.price}</strong>
        </article>
      </div>

      <div className="mx-auto grid max-w-7xl gap-5 px-4 pt-5 sm:px-6 lg:grid-cols-3 lg:px-8">
        <article className="rounded-[28px] border border-emerald-950/10 bg-white p-6 shadow-sm sm:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Practice</p>
          <h2 className="mt-2 font-serif text-2xl text-emerald-950">L’entraînement à votre rythme</h2>
          <p className="mt-4 text-sm leading-6 text-emerald-950/75">2 seaux de balles : <strong className="text-emerald-950">{nonbreakingEuro(practice?.rows[0]?.values[0] ?? "")}</strong> pour les visiteurs, <strong className="text-emerald-950">{nonbreakingEuro(practice?.rows[0]?.values[1] ?? "")}</strong> pour les abonnés.</p>
        </article>
        <article className="rounded-[28px] border border-emerald-950/10 bg-white p-6 shadow-sm sm:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Équipements</p>
          <h2 className="mt-2 font-serif text-2xl text-emerald-950">Tout pour jouer sur place</h2>
          <p className="mt-4 text-sm leading-6 text-emerald-950/75">Chariots, clubs, séries et voiturettes sont proposés à la location sur place.</p>
        </article>
        <article className="rounded-[28px] border border-emerald-950/10 bg-white p-6 shadow-sm sm:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Offre deuxième club</p>
          <h2 className="mt-2 font-serif text-2xl text-emerald-950">Une autre façon d’adhérer</h2>
          <p className="mt-4 text-sm leading-6 text-emerald-950/75">{nonbreakingEuro(secondClub?.rows[0]?.values[0] ?? "")} en individuel · {nonbreakingEuro(secondClub?.rows[1]?.values[0] ?? "")} en couple.</p>
        </article>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 rounded-[28px] border border-emerald-950/10 bg-white px-6 py-7 shadow-sm sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-serif text-2xl text-emerald-950 sm:text-3xl">Plus de renseignements ou d’autres offres ?</h2>
            <p className="mt-2 text-sm leading-6 text-emerald-950/75">Pour plus de renseignements ou pour découvrir d’autres offres, contactez l’accueil.</p>
          </div>
          <a href={`tel:${siteConfig.phoneHref}`} className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-emerald-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-950">Contacter l’accueil · {siteConfig.phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}
