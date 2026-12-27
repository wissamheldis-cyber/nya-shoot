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
  deliverables: string[];
  coverImage: string;
  accentNote: string;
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
  coordinates: "48°51'N · 2°21'E",
  siteUrl: "https://nya-shoot.vercel.app",
  email: "nyashoot.pro@gmail.com",
  whatsappUrl: "https://wa.me/message/QU3UJ2K2POWVB1",
  instagramUrl: "https://www.instagram.com/nya.shoot/",
  hero: {
    eyebrow: "PORTFOLIO PHOTO & VIDÉO — PARIS",
    subtitle:
      "Direction visuelle, reportage haute couture, flash direct urbain et lumière naturelle. Des images vivantes, modernes et pensées pour marquer les esprits.",
    backgroundImage: "/images/sports/sports-01-boxeur-nb-bandages.webp",
    featuredFrames: [
      {
        src: "/images/mode/mode-01-metro-hoodie-noir.webp",
        caption: "MODE — MÉTRO PARIS",
      },
      {
        src: "/images/mariage/mariage-06-portrait-maries.webp",
        caption: "MARIAGE — CHÂTEAU",
      },
      {
        src: "/images/pilates/pilates-01-gotham-portrait.webp",
        caption: "PILATES — GOTHAM PARIS",
      },
      {
        src: "/images/lifestyle/lifestyle-01-nuit-paris-flash.webp",
        caption: "LIFESTYLE — NUIT PARIS",
      },
    ],
  },
  about: {
    eyebrow: "À PROPOS — NYA SHOOT",
    headline: "Saisir l'énergie brute, la lumière juste et l'allure éditoriale.",
    paragraphs: [
      "Basée à Paris, NYA SHOOT accompagne les marques, studios, athlètes, créateurs et couples dans la création de contenus photo et vidéo à forte identité visuelle.",
      "Du contraste tranché au flash direct en environnement urbain jusqu'aux reportages lumineux en extérieur ou en studio Pilates, chaque projet est pensé comme une direction artistique sur-mesure — fluide, contemporaine et livrée prête à publier.",
      "[À compléter : ajoutez ici quelques lignes personnelles sur votre parcours, votre sensibilité visuelle et votre façon de travailler avec vos clients.]",
    ],
    highlights: [
      { label: "BASE", value: "Paris & Île-de-France" },
      { label: "DÉPLACEMENTS", value: "France & International" },
      { label: "FORMATS", value: "Photo HD · Reels · Vidéo" },
      { label: "LIVRAISON", value: "Galerie privée triée & retouchée" },
    ],
    gear: [
      {
        category: "BOÎTIER PRINCIPAL",
        label: "Appareil photo & vidéo",
        value: "[À compléter : modèle exact du boîtier]",
        editable: true,
      },
      {
        category: "OPTIQUES",
        label: "Objectifs utilisés",
        value: "[À compléter : ex. 24-70mm f/2.8, 50mm f/1.4]",
        editable: true,
      },
      {
        category: "LUMIÈRE",
        label: "Flash & éclairage",
        value: "[À compléter : flash cobra / lumière continue]",
        editable: true,
      },
      {
        category: "WORKFLOW",
        label: "Post-production",
        value: "Colorimétrie éditoriale · Tri & livraison rapide",
        editable: false,
      },
    ] as GearItem[],
  },
  legal: {
    ownerFullName: "[À compléter : Prénom et Nom légal]",
    businessStatus: "[À compléter : Entreprise individuelle / Micro-entreprise / SASU]",
    siret: "[À compléter : Numéro SIRET]",
    address: "[À compléter : Adresse de domiciliation professionnelle, Paris, France]",
    vatMention: "TVA non applicable, art. 293 B du CGI [À adapter selon régime fiscal]",
    hostName: "Vercel Inc.",
    hostAddress: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
    hostWebsite: "https://vercel.com",
  },
};

export const SERVICES: ServiceCategory[] = [
  {
    id: "pilates",
    index: "01",
    label: "PILATES",
    shortTagline: "Studios, Reformer & Bien-être",
    description:
      "Reportages lumineux et propres pour studios de Pilates, coachs et marques wellness. Mise en valeur des espaces, du mouvement et de l'expérience client.",
    deliverables: ["Shooting studio & architecture", "Portraits coachs", "Formats réseaux & site web"],
    coverImage: "/images/pilates/pilates-01-gotham-portrait.webp",
    accentNote: "GOTHAM PARIS · OXYTY MONTESSON",
  },
  {
    id: "lifestyle",
    index: "02",
    label: "LIFESTYLE",
    shortTagline: "Urbain, Flash & Portraits",
    description:
      "Séances photo contemporaines en lumière naturelle ou au flash direct nocturne. Des visuels spontanés et cinématographiques pour artistes, créateurs et particuliers.",
    deliverables: ["Portraits éditoriaux", "Ambiance urbaine & nuit", "Direction de pose"],
    coverImage: "/images/lifestyle/lifestyle-01-nuit-paris-flash.webp",
    accentNote: "PARIS BY NIGHT · DIRECT FLASH",
  },
  {
    id: "sports",
    index: "03",
    label: "SPORTS",
    shortTagline: "Combat, Ring & Performance",
    description:
      "Couverture haute intensité de combats, entraînements, vestiaires et athlètes. Contraste fort, tension dramatique et saisie de l'instant décisif.",
    deliverables: ["Reportage combat & backstage", "Portraits athlètes", "Série noir & blanc / couleur"],
    coverImage: "/images/sports/sports-01-boxeur-nb-bandages.webp",
    accentNote: "BOXE · MUAY THAÏ · ATHLÈTES",
  },
  {
    id: "mode",
    index: "04",
    label: "MODE",
    shortTagline: "Éditorial, Lookbook & Street",
    description:
      "Campagnes créatives, lookbooks streetwear ou haute couture dans des décors parisiens bruts. Un regard affûté sur la silhouette, la matière et l'attitude.",
    deliverables: ["Lookbook marque & créateur", "Édito urbain / métro", "Retouche colorimétrique"],
    coverImage: "/images/mode/mode-01-metro-hoodie-noir.webp",
    accentNote: "MAISON MARTINEAU · PARIS",
  },
  {
    id: "mariage",
    index: "05",
    label: "MARIAGE",
    shortTagline: "Reportage, Domaine & Émotion",
    description:
      "Couverture élégante et sensible de votre journée : préparatifs, cérémonie, portraits de couple, détails de réception et moments vrais sur le vif.",
    deliverables: ["Reportage journée complète", "Portraits couple & invités", "Galerie HD privée"],
    coverImage: "/images/mariage/mariage-06-portrait-maries.webp",
    accentNote: "CÉRÉMONIE · CHÂTEAU · RÉCEPTION",
  },
  {
    id: "events",
    index: "06",
    label: "EVENTS",
    shortTagline: "Soirées, Backstage & Ambiance",
    description:
      "Immersion au cœur de vos lancements, soirées privées, pop-ups et événements de marque. Rendu flash immersif et livraison rapide pour vos médias.",
    deliverables: ["Couverture soirée & VIP", "Ambiance & détails lieu", "Sélection express social media"],
    coverImage: "/images/events/events-01-soiree-flash-portrait.webp",
    accentNote: "SOIRÉES PRIVÉES · BRAND EVENTS",
  },
];
