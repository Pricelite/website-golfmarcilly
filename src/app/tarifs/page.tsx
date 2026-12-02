import { publicPageSeo } from "@/data/seo";
import Link from "next/link";
import { CTAButton } from "@/components/ui/cta-button";
import { JsonLd } from "@/components/ui/json-ld";
import { PricingTable } from "@/components/ui/pricing-table";
import { SectionTitle } from "@/components/ui/section-title";
import { getPricingYear } from "@/data/pricing";
import { getPublicPricingSections } from "@/data/public-pricing";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  const year = getPricingYear();
  return buildMetadata(year === 2027 ? {
    ...publicPageSeo.pricing,
    title: "Tarifs 2027 : visiteurs et abonnements",
    description: "Découvrez des exemples de tarifs 2027 pour les green fees et les abonnements du Golf de Marcilly. Contactez l’accueil pour les autres formules.",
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
        <p className="mt-3 max-w-3xl text-sm leading-7 text-emerald-950/75">Les green fees et abonnements ci-dessous présentent un tarif par formule. Les prix varient selon le profil, la saison ou le créneau. Pour connaître toutes les possibilités et le tarif adapté à votre situation, contactez l’accueil.</p>
        <nav aria-label="Catégories de tarifs" className="mt-8">
          <p className="mb-3 text-sm font-medium text-emerald-950/75">Accès direct aux tarifs</p>
          <div className="flex flex-wrap gap-2">
            {(year === 2027
              ? [["decouverte", "Initiation"], ["grand-parcours", "Green fees"], ["green-fees", "Découverte et Footgolf"], ["kaleka", "Kaleka"], ["carnets-green-fees", "Carnets"], ["practice", "Practice"], ["location", "Location"], ["abonnements", "Abonnements"]]
              : [["decouverte", "Initiation"], ["green-fees", "Découverte et Kaleka"], ["grand-parcours", "Grand Parcours"], ["practice", "Practice"], ["abonnements", "Abonnements"], ["location", "Location"]]
            ).map(([id, label]) => <a key={id} href={`#${id}`} className="site-button rounded-full px-4 py-3 text-sm font-semibold">{label}</a>)}
          </div>
        </nav>
        <div className="mt-10 grid gap-6 xl:grid-cols-2">
          {pricingSections.map((section) => (
            <PricingTable key={section.id} section={section} />
          ))}
        </div>
      </section>
    </>
  );
}
