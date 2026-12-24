import Link from "next/link";

export function RestaurantHolidayNotice({ onRestaurantPage = false }: { onRestaurantPage?: boolean }) {
  return (
    <aside aria-labelledby="restaurant-holiday-title" className="bg-[#f7f4e9] px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-[28px] border border-[#d9c99d] bg-emerald-950 px-6 py-6 text-stone-50 shadow-lg shadow-emerald-950/10 sm:px-8 sm:py-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="flex gap-4 sm:gap-5">
          <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#d9c99d]/60 bg-[#d9c99d]/10 font-serif text-2xl text-[#f3dfaa]">✦</span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f3dfaa]">Information de fin d’année</p>
            <h2 id="restaurant-holiday-title" className="mt-2 font-serif text-2xl sm:text-3xl">La Bergerie fait une pause</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-stone-100 sm:text-base">
              Fermeture du restaurant du <strong className="font-semibold text-white">24 décembre 2026 à 15 h</strong> au <strong className="font-semibold text-white">6 janvier 2027 à 12 h</strong>.
            </p>
            <p className="mt-2 text-sm font-medium leading-6 text-[#f3dfaa] sm:text-base">Le bar et le club-house restent ouverts pendant cette période.</p>
          </div>
        </div>
        {!onRestaurantPage ? (
          <Link href="/restaurant" className="inline-flex min-h-11 shrink-0 items-center justify-center self-start rounded-full border border-[#f3dfaa] px-5 py-2 text-sm font-semibold text-[#f3dfaa] transition hover:bg-[#f3dfaa] hover:text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3dfaa] lg:self-auto">
            Voir La Bergerie <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        ) : null}
      </div>
    </aside>
  );
}
