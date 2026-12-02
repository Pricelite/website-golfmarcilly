import { getPricingSections, getPricingYear, type PricingSection } from "./pricing";

const greenFeeIds = new Set([
  "green-fees", "grand-parcours", "grand-parcours-basse-saison", "jeunes",
  "jeunes-basse-saison", "kaleka", "carnets-green-fees",
]);

const subscriptionIds = new Set([
  "abonnements", "abonnements-semaine", "abonnements-temps-plein",
  "abonnement-practice", "deuxieme-club", "abonnements-complementaires",
]);

function amount(value: string): number | undefined {
  const match = value.match(/^(\d[\d\s]*)\s*€/);
  return match ? Number(match[1].replace(/\s/g, "")) : undefined;
}

function lowestPrice(sections: PricingSection[]): string {
  const amounts = sections.flatMap((section) => section.rows.flatMap((row) => row.values.map(amount).filter((value): value is number => value !== undefined)));
  if (!amounts.length) throw new Error("Aucun tarif disponible pour la présentation publique.");
  return `${new Intl.NumberFormat("fr-FR").format(Math.min(...amounts))} €`;
}

function findSections(sections: PricingSection[], ids: Set<string>): PricingSection[] {
  return sections.filter((section) => section.id && ids.has(section.id));
}

export function getPublicPricingSections(now: Date = new Date()): PricingSection[] {
  const sections = getPricingSections(now);
  const greenFees = findSections(sections, greenFeeIds);
  const annualSubscriptions = findSections(sections, new Set([
    "abonnements", "abonnements-semaine", "abonnements-temps-plein", "deuxieme-club",
  ]));
  const year = getPricingYear(now);
  const publicGreenFees: PricingSection = {
    id: "green-fees",
    title: "Green fees",
    year,
    description: "Le tarif dépend du parcours, de la saison et du créneau choisi. D’autres formules et carnets sont disponibles auprès de l’accueil.",
    columns: ["Tarif"],
    rows: [{ label: "À partir de", values: [lowestPrice(greenFees)] }],
    cta: { href: "/contact#reservation", label: "Contacter le golf" },
  };
  const publicSubscriptions: PricingSection = {
    id: "abonnements",
    title: "Abonnements",
    year,
    description: "D’autres abonnements sont disponibles. Le tarif dépend de la formule et du profil. Pour plus de renseignements, contactez le golf.",
    columns: ["Tarif annuel"],
    rows: [{ label: "À partir de", values: [lowestPrice(annualSubscriptions)] }],
    cta: { href: "/contact#reservation", label: "Contacter le golf" },
  };

  let greenFeesAdded = false;
  let subscriptionsAdded = false;
  return sections.flatMap((section) => {
    if (section.id && greenFeeIds.has(section.id)) {
      if (greenFeesAdded) return [];
      greenFeesAdded = true;
      return [publicGreenFees];
    }
    if (section.id && subscriptionIds.has(section.id)) {
      if (subscriptionsAdded) return [];
      subscriptionsAdded = true;
      return [publicSubscriptions];
    }
    return [section];
  });
}

export function getPublicCoursePricing(now: Date = new Date()): Record<string, PricingSection | undefined> {
  const sections = getPricingSections(now);
  const year = getPricingYear(now);
  const practice = sections.find((section) => section.id === "practice");
  const greenFees = sections.find((section) => section.id === "green-fees");
  if (!greenFees) throw new Error("Tarifs découverte et Footgolf introuvables.");
  const kaleka = year === 2027
    ? findSections(sections, new Set(["kaleka"]))
    : [{ ...greenFees, rows: greenFees.rows.filter((row) => row.label.includes("Kaleka")) }];
  const grandParcours = findSections(sections, new Set(["grand-parcours", "grand-parcours-basse-saison"]));
  const simpleRate = (source: PricingSection[], label: string, licence = false): PricingSection => ({
    title: label,
    year,
    columns: ["Tarif"],
    rows: [{ label: "À partir de", values: [lowestPrice(source)] }],
    footnotes: licence ? ["Licence de golf obligatoire pour accéder au Grand Parcours."] : undefined,
  });
  const discovery = greenFees.rows.filter((row) => row.label.includes("Découverte"));
  const footgolf = greenFees.rows.filter((row) => row.label.includes("Footgolf"));
  if (!discovery.length || !footgolf.length) throw new Error("Tarifs découverte ou Footgolf introuvables.");
  return {
    practice,
    "parcours-decouverte-9-trous": simpleRate([{ ...greenFees, rows: discovery }], "Découverte"),
    footgolf: simpleRate([{ ...greenFees, rows: footgolf }], "Footgolf"),
    "pitch-putt-kaleka-18-trous": simpleRate(kaleka, "Kaleka"),
    "parcours-competitions-18-trous": simpleRate(grandParcours, "Grand Parcours", true),
  };
}
