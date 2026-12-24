import { publicPageSeo } from "@/data/seo";
import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { ChristmasSnow } from "@/components/layout/christmas-decorations";
import { ChristmasContest } from "@/components/layout/christmas-contest";
import { Hero } from "@/components/sections/hero";
import { PromoOffersModal } from "@/components/promo-offers-modal";
import { RestaurantHolidayNotice } from "@/components/restaurant-holiday-notice";
import { SponsorMarquee } from "@/components/sections/sponsor-marquee";
import { SiteConditions } from "@/components/sections/site-conditions";
import { CTAButton } from "@/components/ui/cta-button";
import { associationLinks } from "@/data/association";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionTitle } from "@/components/ui/section-title";
import { teachingPros } from "@/data/teaching";
import { getActiveSiteOffers } from "@/data/offers";
import { getPricingSections } from "@/data/pricing";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { buildWebsiteSchema } from "@/lib/schema";
import { listSiteConditions } from "@/lib/site-conditions-store";
import { emptyConditions } from "@/data/site-conditions";
import { isAdminAuthenticated } from "@/lib/initiation/admin-auth";
import { nonbreakingEuro } from "@/lib/nonbreaking-euro";
import { getBlackFriday2026Timing } from "@/lib/offer-campaign";
import { publicHomeAds } from "@/lib/home-ads-store";
import { isRestaurantHolidayNoticeVisible } from "@/lib/restaurant/holiday-notice";

export const metadata = buildMetadata(publicPageSeo.home);

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const adsPromise = publicHomeAds();
  const activeOffers = getActiveSiteOffers();
  const practiceBuckets = getPricingSections().find(section => section.id === "practice")?.rows[0];
  let conditions = emptyConditions();
  let conditionsUnavailable = false;
  try { conditions = await listSiteConditions(); }
  catch {
    conditionsUnavailable = true;
    conditions = conditions.map(condition => ({ ...condition, status: "unknown" }));
  }
  const canEditConditions = Boolean(process.env.ADMIN_PASSWORD?.trim()) && await isAdminAuthenticated(await cookies());
  const ads = await adsPromise;
  // This dynamic Server Component supplies one request timestamp to the client for hydration.
  // eslint-disable-next-line react-hooks/purity
  const offersNow = Date.now();
  const showOffers = activeOffers.length > 0 || getBlackFriday2026Timing(offersNow).phase !== "ended";
  const contestAvailable = process.env.PREVIEW_MODE !== "true"
    && Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL?.trim())
    && Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY?.trim());

  return (
    <>
      <JsonLd data={buildWebsiteSchema()} />

      <div className="relative isolate">
        {showOffers ? <PromoOffersModal initialNow={offersNow} label={activeOffers.length > 0 ? undefined : "Black Friday 2026"} offers={activeOffers} /> : null}

        {isRestaurantHolidayNoticeVisible(offersNow) ? <RestaurantHolidayNotice /> : null}

        <Hero
          eyebrow="Bienvenue au Golf de Marcilly"
          playCta={{ label: "Jouer", href: "/golf" }}
          appCta={{ label: "Télécharger FlashGolf", href: siteConfig.flashGolfUrl }}
          subtitle="Jouez, découvrez le golf ou déjeunez à La Bergerie. À Marcilly-en-Villette, le domaine accueille golfeurs, débutants et visiteurs."
          title={"Golf de Marcilly\u00a0: 45\u00a0trous près\u00a0d’Orléans"}
        />
        <ChristmasSnow />
        <ChristmasContest available={contestAvailable} />
      </div>

      <nav aria-label="Accès au planning des compétitions" className="border-b border-emerald-950/10 bg-white/60">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <span className="mr-2 text-sm font-semibold text-emerald-950">Vous jouez en compétition ?</span>
          <CTAButton href="/association-sportive#competitions" variant="ghost">Calendrier des compétitions</CTAButton>
          <CTAButton href={associationLinks.starts} variant="ghost">Consulter les départs</CTAButton>
          <CTAButton href={associationLinks.results} variant="ghost">Voir les résultats</CTAButton>
        </div>
      </nav>

      <SiteConditions conditions={conditions} editable={canEditConditions} ads={ads} unavailable={conditionsUnavailable} preview={process.env.PREVIEW_MODE === "true"} />

      <section aria-labelledby="discovery-title" className="border-y border-emerald-950/10 bg-emerald-50/70 py-10 sm:py-14">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">Vos premiers pas</p>
            <h2 id="discovery-title" className="mt-3 font-serif text-3xl sm:text-4xl">Votre première partie commence ici</h2>
            <p className="mt-4 text-base leading-7 text-emerald-950/80">1 h avec un pro, puis 1 h 30 sur le parcours 9 trous en autonomie. Le matériel est fourni dans les deux formules.</p>
            <p className="mt-5 text-sm leading-7 text-emerald-950/80">Votre demande sera confirmée par l’équipe selon les disponibilités. Paiement sur place.</p>
            <div className="mt-5 flex flex-wrap gap-3"><CTAButton href="/initiation/reservation">Voir les dates d’initiation</CTAButton><CTAButton href="/je-debute-le-golf" variant="ghost">Comparer les formules</CTAButton></div>
          </div>
          {practiceBuckets ? <Link href="/je-debute-le-golf#practice" className="group relative block min-h-64 overflow-hidden rounded-[28px] bg-emerald-950 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
            <Image src="/images/practice-golf.webp" alt="Vue aérienne des postes d’entraînement du practice" fill sizes="(max-width: 1024px) 100vw, 520px" className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none" />
            <span className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/35 to-transparent" aria-hidden="true" />
            <span className="relative flex min-h-64 flex-col justify-end p-6 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-[0.18em]">Sans réservation · Practice</span>
              <strong className="mt-2 font-serif text-3xl font-normal">{practiceBuckets.label}</strong>
              <span className="mt-1 text-lg font-semibold">{nonbreakingEuro(practiceBuckets.values[0])} <span className="text-xs font-normal">tarif extérieur</span></span>
              <span className="mt-3 text-sm underline underline-offset-4">Découvrir le practice →</span>
            </span>
          </Link> : null}
        </div>
      </section>

      <section id="restaurant" className="bg-[#efeadd] py-10 sm:py-14">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[28px] lg:aspect-[3/2]">
            <Image src="/restaurant/gallery/bar.webp" alt="Le bar et la salle du restaurant La Bergerie" fill sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) calc(100vw - 48px), (max-width: 1280px) calc((100vw - 112px) / 2), 584px" className="object-cover" />
          </div>
          <div>
            <SectionTitle
              eyebrow="Restaurant La Bergerie"
              title="Déjeuner au golf, même sans jouer"
              description="La Bergerie accueille les golfeurs et les visiteurs pour le déjeuner. Consultez la carte, les horaires et demandez votre table."
            />
            <div className="mt-6 flex flex-wrap gap-3"><CTAButton href="/restaurant">Découvrir La Bergerie</CTAButton><CTAButton href="/restaurant#horaires-restaurant" variant="ghost">Consulter les horaires</CTAButton></div>
          </div>
        </div>
      </section>

      <section aria-label="Cours et événements" className="mx-auto grid max-w-7xl gap-5 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-2 lg:px-8">
        <article id="enseignement" className="scroll-mt-28 rounded-3xl border border-emerald-950/15 bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">Cours et école de golf</p>
          <h2 className="mt-3 font-serif text-3xl">Progressez avec nos enseignants</h2>
          <div className="mt-5 flex flex-wrap gap-4">{teachingPros.map(pro => <div key={pro.name} className="w-20 text-center"><Image src={pro.image} alt={pro.name} width={80} height={80} sizes="80px" className="h-20 w-20 rounded-2xl object-cover object-top" /><p className="mt-2 text-xs leading-5 text-emerald-950/80"><span className="block">{pro.name.split(" ")[0]}</span><span className="block">{pro.name.split(" ").slice(1).join(" ")}</span></p></div>)}</div>
          <p className="mt-5 text-sm leading-7 text-emerald-950/80">École de golf pour les enfants, cours collectifs et particuliers pour les adultes. Retrouvez les formules et les contacts des pros.</p>
          <div className="mt-5"><CTAButton href="/enseignement">Choisir mon cours</CTAButton></div>
        </article>
        <article id="evenements" className="scroll-mt-28 overflow-hidden rounded-3xl bg-emerald-950 text-white">
          <div className="relative h-36 sm:h-44"><Image src="/restaurant/gallery/buffet-cocktail.jpg" alt="Buffet de bouchées salées préparé pour une réception à La Bergerie" fill sizes="(max-width: 1024px) 90vw, 584px" className="object-cover" /></div>
          <div className="p-6 sm:p-8"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-100">Séminaires et groupes</p><h2 className="mt-3 font-serif text-3xl">Réunissez-vous au golf</h2><p className="mt-4 text-sm leading-7 text-stone-100">Réunion équipée, activité de golf et restauration sur place : présentez-nous votre projet pour une proposition adaptée.</p><div className="mt-5"><CTAButton href="/evenements#devis" variant="secondary">Demander un devis</CTAButton></div></div>
        </article>
      </section>

      <nav aria-label="Actualités et compétitions" className="mx-auto flex max-w-7xl flex-wrap gap-3 px-4 py-6 sm:px-6 lg:px-8">
        <CTAButton href="/actualites" variant="secondary">Actualités et conseils</CTAButton>
        <CTAButton href="/association-sportive#competitions" variant="secondary">Calendrier des compétitions</CTAButton>
      </nav>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionTitle
          description={`${siteConfig.addressLine1}, ${siteConfig.addressLine2}.`}
          eyebrow="Nous trouver"
          title="Un accès simple depuis Orléans"
        />
        <div className="mt-8 max-w-3xl">
          <div className="rounded-[32px] border border-emerald-950/10 bg-white p-8 shadow-sm shadow-emerald-950/5">
            <h2 className="font-serif text-3xl text-emerald-950">Nous contacter</h2>
            <div className="mt-6 space-y-3 text-sm leading-7 text-emerald-950/76">
              <p>{siteConfig.addressLine1}</p>
              <p>{siteConfig.addressLine2}</p>
              <p>
                <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phoneDisplay}</a>
              </p>
              <p>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton href="/contact">Voir la page contact</CTAButton>
              <CTAButton href={`tel:${siteConfig.phoneHref}`} variant="secondary">Appeler le golf</CTAButton>
            </div>
          </div>
        </div>
      </section>
      <div className="border-t border-emerald-950/10 py-6">
        <p className="px-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">Ils accompagnent la vie du club</p>
        <SponsorMarquee />
      </div>
    </>
  );
}
