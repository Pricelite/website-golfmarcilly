import { getPricingSections, getPricingYear, type PricingSection } from "./pricing";

type Selection = { label: string; value: number; displayLabel?: string; note?: string };

const selections2026: Record<string, Selection[]> = {
  "green-fees": [
    { label: "9 trous Découverte ou Footgolf", value: 0, displayLabel: "Découverte ou Footgolf · 9 trous" },
    { label: "18 trous Kaleka course aller et retour", value: 1, displayLabel: "Kaleka · 18 trous", note: "Tarif licencié." },
  ],
  "grand-parcours": [{ label: "18 trous Grand Parcours", value: 0, displayLabel: "18 trous", note: "Licence de golf obligatoire." }],
  abonnements: [{ label: "31 à 74 ans", value: 1, displayLabel: "Individuel · 31 à 74 ans" }],
  "abonnements-semaine": [{ label: "74 ans et moins", value: 1, displayLabel: "Individuel · 74 ans et moins" }],
  "abonnements-temps-plein": [{ label: "36 à 74 ans", value: 1, displayLabel: "Individuel · 36 à 74 ans" }],
};

const selections2027: Record<string, Selection[]> = {
  "grand-parcours": [{ label: "De 9 h à avant 12 h", value: 2, displayLabel: "18 trous · semaine, de 9 h à avant 12 h" }],
  "grand-parcours-basse-saison": [{ label: "Avant 11 h", value: 2, displayLabel: "18 trous · semaine, avant 11 h" }],
  jeunes: [{ label: "Avant 11 h", value: 1, displayLabel: "Moins de 20 ans · 18 trous, avant 11 h" }],
  "jeunes-basse-saison": [{ label: "Avant 11 h", value: 1, displayLabel: "Moins de 20 ans · 18 trous, avant 11 h" }],
  "green-fees": [
    { label: "Découverte 9 trous", value: 0 },
    { label: "Footgolf 9 trous", value: 0 },
  ],
  kaleka: [{ label: "Haute saison", value: 1, displayLabel: "Kaleka · 18 trous" }],
  "carnets-green-fees": [{ label: "5 green fees · Semaine", value: 0, displayLabel: "5 green fees · 18 trous, semaine" }],
  "abonnement-practice": [{ label: "Lundi, mardi et vendredi", value: 0 }],
  abonnements: [{ label: "31 à 74 ans", value: 0, displayLabel: "Individuel · 31 à 74 ans" }],
  "abonnements-semaine": [{ label: "74 ans et moins", value: 0, displayLabel: "Individuel · 74 ans et moins" }],
  "abonnements-temps-plein": [{ label: "36 à 74 ans", value: 0, displayLabel: "Individuel · 36 à 74 ans" }],
  "deuxieme-club": [{ label: "Individuel", value: 0 }],
  "abonnements-complementaires": [{ label: "Abonnement voiturette", value: 0 }],
};

export function getPublicPricingSections(now: Date = new Date()): PricingSection[] {
  const selections = getPricingYear(now) === 2027 ? selections2027 : selections2026;
  return getPricingSections(now).map((section) => {
    const selected = section.id ? selections[section.id] : undefined;
    if (!selected) return section;
    return {
      ...section,
      description: section.description?.replace(/Première année[^.]*\./, "").trim() || undefined,
      columns: ["Tarif"],
      cta: section.cta ?? { href: "/contact#reservation", label: "Demander les autres tarifs" },
      rows: selected.map(({ label, value, displayLabel, note }) => {
        const source = section.rows.find((row) => row.label === label);
        if (!source?.values[value]) throw new Error(`Tarif représentatif introuvable : ${section.id} / ${label}`);
        return { label: displayLabel ?? label, values: [source.values[value]], note };
      }),
      footnotes: section.footnotes?.filter((footnote) => !footnote.includes("Green fee Le Club")),
    };
  });
}
