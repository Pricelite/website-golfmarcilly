// TODO propriétaire : coordonnées propres à l'AS et bulletin
// d'adhésion, équipes/capitaines et documents validés de l'AS.
// Sources consultées : https://www.marcilly.com/l-association
// https://www.ffgolf.org/golf-amateur/jouer-en-competition
// https://www.ffgolf.org/emploi-et-formation/benevoles-sportifs/animateur-sportif-benevole-de-club
export const associationLinks = {
  starts: "https://pages.ffgolf.org/departs/golf/5824d6b19f01d21a2e53b0249f2e9656",
  results: "https://pages.ffgolf.org/resultats/liste-competitions/5824d6b19f01d21a2e53b0249f2e9656",
};

// Tarifs 2027 communiqués par le propriétaire pour la licence ffgolf seule.
export const associationLicences2027 = [
  { category: "Adulte", age: "Plus de 25 ans", price: "63 €" },
  { category: "Jeune adulte", age: "19 à 25 ans", price: "39 €" },
  { category: "Jeune", age: "13 à 18 ans", price: "25 €" },
  { category: "Enfant", age: "Moins de 13 ans", price: "22 €" },
] as const;

export const associationMembership = {
  description: "Adhérer à l’AS, c’est prendre part à la vie de Marcilly : soutenir les compétitions et les animations, partager des moments avec les autres joueurs et porter les couleurs du club.",
  offers: [
    { title: "Personne seule", price: "50 €", detail: "Adhésion AS 2027" },
    { title: "Couple", price: "90 €", detail: "Adhésion AS 2027 pour deux personnes" },
  ],
  support: {
    title: "Je soutiens mon club",
    donationUrl: "https://www.soutienstonclub.fr/project/le-golf-de-haut-niveau-pour-tous/donate",
    price: "100 €",
    detail: "par personne",
    taxRate: "66 %",
    taxReduction: "66 €",
    afterTaxCost: "34 €",
    description: "Cette formule permet de soutenir davantage les actions de l’association sportive.",
  },
  benefits: [
    "Participez aux rencontres et aux compétitions réservées aux adhérents, selon leurs conditions d’inscription.",
    "Profitez des tarifs réservés aux membres de l’AS lorsqu’ils sont proposés.",
    "Représentez Marcilly en compétition par équipes, sous réserve des conditions sportives et fédérales.",
  ],
} as const;

export const associationPartner = {
  name: "SwingFlow",
  href: "https://swingflow.fr/",
  logo: "/partners/swingflow.png",
  description: "Retrouvez vos séances, vos progrès et vos objectifs de saison dans un même espace.",
} as const;

export const associationRoles = [
  {
    title: "Partager la vie du club",
    description: "Une association sportive rassemble des joueurs autour d’une passion commune. C’est un cadre pour faire connaissance, s’impliquer et partager des moments de golf.",
  },
  {
    title: "Faire vivre le sport",
    description: "Compétitions individuelles, rencontres et jeu en équipe : la vie associative donne une dimension collective à la pratique du golf.",
  },
  {
    title: "S’engager comme bénévole",
    description: "Les bénévoles contribuent à l’accueil et à l’organisation de la vie sportive. Selon leurs missions, ils peuvent aussi accompagner les jeunes aux côtés des enseignants.",
  },
];

export const associationGroups = [
  {
    eyebrow: "Jouer ensemble",
    title: "Nos équipes",
    description: "Découvrez la vie collective du club et les rendez-vous joués sous les couleurs de Marcilly. L’accueil vous renseignera sur les équipes, les capitaines et les modalités de participation.",
    href: "/association-sportive/equipes",
    cta: "Découvrir les équipes",
  },
  {
    eyebrow: "Partager l’expérience",
    title: "Les seniors",
    description: "Les joueuses et joueurs seniors se retrouvent lors des compétitions amicales et des rendez-vous inscrits au calendrier sportif du club.",
    href: "https://www.amicale-golf-seniors-45.com/",
    cta: "Voir les rendez-vous seniors",
  },
] as const;

export const associationFaqs = [
  {
    question: "Comment rejoindre l’association ?",
    answer: "Pour 2027, l’adhésion à l’AS est de 50 € pour une personne seule ou de 90 € pour un couple. Vous pouvez aussi choisir la formule de soutien « Je soutiens mon club » à 100 € par personne. Contactez l’accueil du golf pour connaître les modalités d’adhésion et de don.",
  },
  {
    question: "Je souhaite jouer ma première compétition : par où commencer ?",
    answer: "Repérez une épreuve dans le calendrier, puis demandez à l’accueil les conditions de participation et la procédure d’inscription. Elles dépendent de l’épreuve choisie.",
  },
  {
    question: "Comment proposer mon aide ?",
    answer: "Indiquez à l’accueil que vous souhaitez aider l’association, en précisant vos disponibilités et ce qui vous intéresse : accueil des joueurs, organisation d’un rendez-vous ou vie du club.",
  },
];
