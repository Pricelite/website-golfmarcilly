export const christmasContestPrizes = [
  { label: "Un seau de balles", count: 10 },
  { label: "Une initiation pour deux personnes", count: 1 },
  { label: "Un green fee 18 trous", count: 2 },
  { label: "Un bon repas à La Bergerie de 30 €", count: 1 },
  { label: "Un parcours découverte", count: 10 },
  { label: "Un relève-pitch", count: 5 },
] as const;

export const christmasContestStartsAt = Date.parse("2026-12-01T00:00:00+01:00");
export const christmasContestEndsAt = Date.parse("2027-01-01T00:00:00+01:00");

export function christmasContestIsOpen(now: number): boolean {
  return now >= christmasContestStartsAt && now < christmasContestEndsAt;
}
