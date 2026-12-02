import { publicPageSeo } from "@/data/seo";
import Link from "next/link";
import { CTAButton } from "@/components/ui/cta-button";
import { JsonLd } from "@/components/ui/json-ld";
import { PricingTable } from "@/components/ui/pricing-table";
import { SectionTitle } from "@/components/ui/section-title";
import { getPricingYear } from "@/data/pricing";
import { getPublicPricingSections } from "@/data/public-pricing";
import { nonbreakingEuro } from "@/lib/nonbreaking-euro";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  const year = getPricingYear();
  return buildMetadata(year === 2027 ? {
    ...publicPageSeo.pricing,
    title: "Tarifs 2027 : visiteurs et abonnements",
    description: "Découvrez les tarifs de départ des green fees et abonnements 2027 du Golf de Marcilly. Contactez le golf pour connaître les conditions et les autres formules.",
  } : publicPageSeo.pricing);
}

export default function PricingPage() {
  const now = new Date();
  const year = getPricingYear(now);
  const pricingSections = getPublicPricingSections(now);
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: "Tarifs", path: "/tarifs" },
        ])}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            as="h1"
            eyebrow={`Tarifs ${year}`}
            title="Tarifs du golf : visiteurs et abonnements"
          />
          <CTAButton href="/contact#reservation" variant="secondary">Besoin d’un conseil ?</CTAButton>
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-emerald-950/75">Choisissez votre formule après avoir découvert nos <Link href="/golf" className="font-semibold underline underline-offset-4">parcours et notre practice</Link>. Pour un premier essai, les <Link href="/je-debute-le-golf#initiations" className="font-semibold underline underline-offset-4">initiations avec matériel fourni</Link> permettent de commencer sans expérience préalable.</p>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-emerald-950/75">Découvrez nos tarifs de départ pour les green fees et les abonnements. D’autres formules sont disponibles : contactez le golf pour connaître les conditions et choisir celle qui vous convient.</p>
        <nav aria-label="Catégories de tarifs" className="mt-8">
          <p className="mb-3 text-sm font-medium text-emerald-950/75">Accès direct aux tarifs</p>
          <div className="flex flex-wrap gap-2">
            {[["decouverte", "Initiation"], ["green-fees", "Green fees"], ["abonnements", "Abonnements"], ["practice", "Practice"], ["location", "Location"]].map(([id, label]) => <a key={id} href={`#${id}`} className="site-button rounded-full px-4 py-3 text-sm font-semibold">{label}</a>)}
          </div>
        </nav>
        <div className="mt-10 grid gap-6 xl:grid-cols-2">
          {pricingSections.map((section) => section.id === "green-fees" || section.id === "abonnements" ? (
            <section key={section.id} id={section.id} className="relative flex scroll-mt-28 flex-col rounded-[28px] border border-emerald-950/10 bg-white p-6 shadow-sm shadow-emerald-950/5 sm:p-8">
              {(section.id === "green-fees"
                ? ["grand-parcours", "grand-parcours-basse-saison", "jeunes", "jeunes-basse-saison", "kaleka", "carnets-green-fees"]
                : ["abonnements-semaine", "abonnements-temps-plein", "abonnement-practice", "deuxieme-club", "abonnements-complementaires"]
              ).map((id) => <span key={id} id={id} aria-hidden="true" className="absolute top-0 scroll-mt-28" />)}
              <h2 className="font-serif text-2xl text-emerald-950">{section.title}</h2>
              <p className="mt-6 text-sm font-medium uppercase tracking-[0.14em] text-emerald-800">À partir de</p>
              <p className="mt-1 font-serif text-5xl text-emerald-950">{nonbreakingEuro(section.rows[0].values[0])}<span className="ml-2 font-sans text-base text-emerald-950/70">{section.id === "abonnements" ? "/ an" : "/ personne"}</span></p>
              <p className="mt-5 flex-1 text-sm leading-7 text-emerald-950/75">{section.description}</p>
              <div className="mt-6"><CTAButton href="/contact#reservation">Contacter le golf</CTAButton></div>
            </section>
          ) : <PricingTable key={section.id} section={section} />)}
        </div>
      </section>
    </>
  );
}
