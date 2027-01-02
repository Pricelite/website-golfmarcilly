import { CTAButton } from "@/components/ui/cta-button";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionTitle } from "@/components/ui/section-title";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Tarifs 2027 : l’essentiel",
  description: "Abonnements, Pass Liberté, green fees et avantages membres du Golf de Marcilly en 2027.",
  path: "/tarifs",
});

const cardClass = "overflow-hidden rounded-[28px] border border-emerald-950/10 bg-white shadow-sm shadow-emerald-950/5";
const headingClass = "bg-emerald-950 px-6 py-5 font-serif text-2xl text-white sm:px-8";

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: "Tarifs", path: "/tarifs" },
        ])}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle
          as="h1"
          eyebrow="Golf de Marcilly"
          title="L’Essentiel 2027"
          description="Abonnements, Pass Liberté, green fees et avantages : les principales formules pour jouer à Marcilly."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <article id="abonnements" className={cardClass}>
            <h2 className={headingClass}>Abonnements 2027</h2>
            <div className="divide-y divide-emerald-950/10 px-6 sm:px-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 py-5">
                <h3 className="text-lg font-semibold">Individuel</h3>
                <p className="font-serif text-2xl font-semibold text-emerald-950">de 220,80 € à 1 241,08 € / an</p>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 py-5">
                <h3 className="text-lg font-semibold">Couple</h3>
                <p className="font-serif text-2xl font-semibold text-emerald-950">de 731,58 € à 2 113,24 € / an</p>
              </div>
            </div>
            <p className="px-6 pb-6 text-sm text-emerald-950/75 sm:px-8">Parcours courts et Grand Parcours 18 trous.</p>
          </article>

          <article id="pass-liberte" className={cardClass}>
            <h2 className={headingClass}>Pass Liberté <span className="font-sans text-sm font-semibold">· Nouveauté 2027</span></h2>
            <div className="px-6 py-6 sm:px-8">
              <p className="text-lg font-medium">45 trous : jouez sur l’ensemble des parcours, à votre rythme.</p>
              <p className="mt-5 font-serif text-5xl font-semibold text-emerald-950">199 € <span className="font-sans text-base font-normal">/ an</span></p>
              <p className="mt-5 text-lg font-semibold">6 green fees inclus</p>
              <p className="mt-2 text-sm leading-6 text-emerald-950/75">Puis 20 % de réduction sur tous vos green fees du Grand Parcours et de Kaleka Off Course.</p>
            </div>
          </article>

          <section id="avantages" className={`${cardClass} lg:col-span-2`}>
            <h2 className={headingClass}>Les avantages membres</h2>
            <div className="grid gap-px bg-emerald-950/10 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white p-6 sm:p-8"><h3 className="font-semibold">Parrainage</h3><p className="mt-2 font-serif text-3xl font-semibold">−5 %</p><p className="mt-1 text-sm text-emerald-950/75">sur votre abonnement</p></div>
              <div className="bg-white p-6 sm:p-8"><h3 className="font-semibold">Restauration</h3><p className="mt-2 font-serif text-3xl font-semibold">−10 %</p><p className="mt-1 text-sm text-emerald-950/75">sur la restauration</p></div>
              <div className="bg-white p-6 sm:p-8"><h3 className="font-semibold">Porte-monnaie électronique</h3><p className="mt-2 font-serif text-3xl font-semibold">10 %</p><p className="mt-1 text-sm text-emerald-950/75">crédités à partir de 50 €</p></div>
              <div className="bg-white p-6 sm:p-8"><h3 className="font-semibold">Invitez un ami</h3><p className="mt-2 font-serif text-3xl font-semibold">5 green fees</p><p className="mt-1 text-sm text-emerald-950/75">offerts</p></div>
            </div>
          </section>

          <article id="grand-parcours" className={cardClass}>
            <h2 className={headingClass}>Green fees · Grand Parcours</h2>
            <div className="grid gap-px bg-emerald-950/10 sm:grid-cols-2">
              <div className="bg-white p-6 sm:p-8"><h3 className="text-lg font-semibold">Haute saison</h3><p className="text-sm text-emerald-950/70">Du 1er mars au 31 octobre</p><p className="mt-4 font-serif text-3xl font-semibold">de 25 € à 59 €</p></div>
              <div className="bg-white p-6 sm:p-8"><h3 className="text-lg font-semibold">Basse saison</h3><p className="text-sm text-emerald-950/70">Du 1er novembre au 28 février</p><p className="mt-4 font-serif text-3xl font-semibold">de 25 € à 39 €</p></div>
            </div>
          </article>

          <article id="adhesion" className={cardClass}>
            <h2 className={headingClass}>Offres d’adhésion</h2>
            <div className="divide-y divide-emerald-950/10 px-6 sm:px-8">
              <div className="py-5"><h3 className="text-lg font-semibold">Nouveau membre</h3><p className="mt-2 font-serif text-2xl font-semibold">de 800 € à 1 000 €</p><p className="text-sm text-emerald-950/70">Individuel</p></div>
              <div className="py-5"><h3 className="text-lg font-semibold">2e club</h3><p className="mt-2 text-sm"><strong className="font-serif text-2xl">750 €</strong> individuel <span aria-hidden="true">·</span> <strong className="font-serif text-2xl">1 200 €</strong> couple</p></div>
            </div>
          </article>
        </div>

        <ul className="mt-6 grid gap-3 rounded-[28px] border border-emerald-950/10 bg-emerald-50/70 p-6 text-sm font-medium sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          <li>Jouez 7 jours sur 7, hors jours fériés</li>
          <li>Haute et basse saison</li>
          <li>Abonnements valides 12 mois</li>
          <li>Practice et locations : balles, chariots, voiturettes…</li>
        </ul>

        <div className="mt-8"><CTAButton href="/contact">Nous contacter</CTAButton></div>
      </section>
    </>
  );
}

