export type ServiceCategoryId =
  | "pilates"
  | "lifestyle"
  | "sports"
  | "mode"
  | "mariage"
  | "events";

export interface ServiceCategory {
  id: ServiceCategoryId;
  index: string;
  label: string;
  shortTagline: string;
  description: string;
  coverImage: string;
}

export interface GearItem {
  category: string;
  label: string;
  value: string;
  editable?: boolean;
}

export const SITE_CONFIG = {
  brandName: "NYA SHOOT",
  monogram: "NYAS",
  role: "Photographe & Vidéaste",
  handle: "@nya.shoot",
  location: "Paris, France",
  siteUrl: "https://nya-shoot.vercel.app",
  email: "nyashoot.pro@gmail.com",
  whatsappUrl: "https://wa.me/message/QU3UJ2K2POWVB1",
  instagramUrl: "https://www.instagram.com/nya.shoot/",
  hero: {
    statementLine1: "Photographe & vidéaste basée à Paris.",
    statementLine2: "Mode, mariage, pilates, lifestyle, sport & événements.",
    backgroundImage: "/images/sports/sports-01-boxeur-nb-bandages.webp",
  },
  about: {
    quote:
      "Saisir l’instant juste — entre esthétique éditoriale, flash direct urbain et lumière naturelle.",
    paragraphs: [
      "Basée à Paris, NYA SHOOT accompagne les marques, studios, athlètes, créateurs et couples dans la création d’images photographiques et vidéo à l’esthétique affirmée.",
      "Du contraste tranché au flash direct en environnement urbain — pour la mode, le sport et les événements — jusqu’à la douceur d’une lumière naturelle en reportage mariage ou en studio Pilates, chaque projet est pensé avec exigence, simplicité et naturel.",
      "[À compléter : ajoutez ici quelques lignes personnelles sur votre parcours et votre sensibilité visuelle.]",
    ],
    portraitImage: "/images/mode/mode-01-metro-hoodie-noir.webp",
    facts: [
      { label: "Base", value: "Paris & déplacements" },
      { label: "Formats", value: "Photo HD · Vidéo · Reels" },
      { label: "Livraison", value: "Galerie privée triée & retouchée" },
    ],
    gear: [
      {
        category: "Boîtier",
        label: "Appareil photo & vidéo",
        value: "[À compléter : modèle exact du boîtier]",
        editable: true,
      },
      {
        category: "Optiques",
        label: "Objectifs",
        value: "[À compléter : ex. 24–70mm f/2.8, 50mm f/1.4]",
        editable: true,
      },
      {
        category: "Lumière",
        label: "Éclairage",
        value: "[À compléter : flash cobra / lumière continue]",
        editable: true,
      },
      {
        category: "Post-production",
        label: "Traitement",
        value: "Colorimétrie éditoriale · Tri & livraison rapide",
        editable: false,
      },
    ] as GearItem[],
  },
  legal: {
    ownerFullName: "[À compléter : Prénom et Nom légal]",
    businessStatus:
      "[À compléter : Entreprise individuelle / Micro-entreprise / SASU]",
    siret: "[À compléter : Numéro SIRET]",
    address:
      "[À compléter : Adresse de domiciliation professionnelle, Paris, France]",
    vatMention:
      "TVA non applicable, art. 293 B du CGI [À adapter selon régime fiscal]",
    hostName: "Vercel Inc.",
    hostAddress: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
    hostWebsite: "https://vercel.com",
  },
};

export const SERVICES: ServiceCategory[] = [
  {
    id: "pilates",
    index: "01",
    label: "Pilates",
    shortTagline: "Studios, mouvement & lumière naturelle",
    description:
      "Reportages lumineux et épurés pour studios de Pilates, coachs et marques bien-être.",
    coverImage: "/images/pilates/pilates-01-gotham-portrait.webp",
  },
  {
    id: "lifestyle",
    index: "02",
    label: "Lifestyle",
    shortTagline: "Urbain, flash direct & portraits",
    description:
      "Séances photo contemporaines en lumière naturelle ou au flash direct nocturne.",
    coverImage: "/images/lifestyle/lifestyle-01-nuit-paris-flash.webp",
  },
  {
    id: "sports",
    index: "03",
    label: "Sports",
    shortTagline: "Combat, backstage & intensité",
    description:
      "Couverture haute intensité de combats, entraînements, vestiaires et athlètes.",
    coverImage: "/images/sports/sports-01-boxeur-nb-bandages.webp",
  },
  {
    id: "mode",
    index: "04",
    label: "Mode",
    shortTagline: "Éditorial, lookbook & street",
    description:
      "Campagnes créatives et lookbooks dans des décors parisiens bruts et graphiques.",
    coverImage: "/images/mode/mode-01-metro-hoodie-noir.webp",
  },
  {
    id: "mariage",
    index: "05",
    label: "Mariage",
    shortTagline: "Reportage, domaine & émotion",
    description:
      "Couverture sensible et lumineuse des préparatifs, de la cérémonie et de la réception.",
    coverImage: "/images/mariage/mariage-06-portrait-maries.webp",
  },
  {
    id: "events",
    index: "06",
    label: "Events",
    shortTagline: "Soirées, lancements & ambiance",
    description:
      "Immersion au cœur de vos soirées privées, lancements et événements de marque.",
    coverImage: "/images/events/events-01-soiree-flash-portrait.webp",
  },
];
