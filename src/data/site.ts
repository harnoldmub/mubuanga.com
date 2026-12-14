/**
 * Navigation, 6 expertises, chiffres clés et fuseaux horaires.
 * Les études de cas restent dans `projects.ts` et la biographie dans `profile.ts`.
 */

export const nav = [
  { href: "/projets", label: "Projets" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
] as const;

export const services = [
  {
    id: "sites-internet",
    number: "01",
    title: "Sites internet",
    lead: "Sites vitrines, corporate, institutionnels, portfolios, landing pages et expériences digitales premium.",
    body: "Direction artistique sur-mesure, architecture éditoriale claire, animations fluides et performances optimales. Chaque site est conçu pour inspirer confiance dès les premières secondes et convertir vos visiteurs.",
    deliverables: [
      "Direction artistique & design UI/UX",
      "Site vitrine, institutionnel ou marque-pays",
      "Animations éditoriales & micro-interactions",
      "SEO technique & Core Web Vitals",
    ],
    examples: ["rdc-coeur-afrique", "lombayo-consulting", "maison-croustille"],
  },
  {
    id: "applications-plateformes",
    number: "02",
    title: "Applications et plateformes",
    lead: "Applications web, applications mobiles, plateformes métiers, SaaS et espaces clients.",
    body: "De l'idée au produit en production : cadrage fonctionnel, modélisation des données, développement full-stack, paiements et suivi utilisateurs. Une interface claire, rapide et pensée pour un usage quotidien.",
    deliverables: [
      "Cadrage produit & architecture technique",
      "Applications web & mobiles (PWA / React / Next.js)",
      "Plateformes SaaS multi-tenant & espaces clients",
      "Authentification, paiements & API",
    ],
    examples: ["daylora", "bloc-leopards", "awa-network"],
  },
  {
    id: "e-commerce",
    number: "03",
    title: "E-commerce",
    lead: "Boutiques en ligne, marketplaces, paiements, gestion des commandes et fidélisation.",
    body: "Des expériences d'achat rapides et rassurantes, adaptées au mobile et connectées aux moyens de paiement locaux ou internationaux (Stripe, Mobile Money, virements).",
    deliverables: [
      "Boutique en ligne & catalogue sur-mesure",
      "Tunnel d'achat optimisé mobile-first",
      "Paiement en ligne & Mobile Money",
      "Gestion des stocks, commandes & clients",
    ],
    examples: ["cozy-interieur", "malkya"],
  },
  {
    id: "logiciels-gestion",
    number: "04",
    title: "Logiciels de gestion",
    lead: "Back-offices, CRM, tableaux de bord, gestion des accès, workflows et automatisation des processus.",
    body: "Des outils internes robustes qui structurent l'activité d'une organisation : gestion des droits et permissions, suivi des dossiers, validations métier, imports/exports et traçabilité complète.",
    deliverables: [
      "Back-offices métier & portails d'administration",
      "CRM & outils de suivi opérationnel",
      "Gestion fine des rôles & permissions",
      "Tableaux de bord & exports automatisés",
    ],
    examples: ["amcros-institut", "e-visa", "daylora"],
  },
  {
    id: "intelligence-artificielle",
    number: "05",
    title: "Intelligence artificielle",
    lead: "Agents IA, assistants conversationnels, automatisation, intégration de modèles et traitement de données.",
    body: "Des intégrations IA utiles et maîtrisées : assistants branchés sur vos données métier, qualification automatique de demandes, génération de synthèses et workflows automatisés avec validation humaine.",
    deliverables: [
      "Assistants conversationnels & agents métier",
      "Automatisation de workflows (n8n, API)",
      "Qualification & synthèse intelligente de demandes",
      "Intégration de modèles LLM sécurisée",
    ],
    examples: [],
  },
  {
    id: "conseil-pilotage",
    number: "06",
    title: "Conseil et pilotage",
    lead: "Cadrage, stratégie numérique, audit, accompagnement, architecture et gestion de projets.",
    body: "Un interlocuteur unique capable de comprendre vos enjeux métier, de structurer la feuille de route, d'arbitrer les choix techniques et de piloter la réalisation jusqu'à la mise en production.",
    deliverables: [
      "Audit technique, UX & conversion",
      "Cadrage fonctionnel & cahier des charges",
      "Architecture logicielle & choix de stack",
      "Direction & pilotage de projet de A à Z",
    ],
    examples: ["avc", "dgm"],
  },
] as const;

export const figures = [
  { value: "10+", label: "années d'expérience en développement et pilotage" },
  { value: "6 500+", label: "demandes traitées sur une plateforme événementielle" },
  { value: "3", label: "pays d'intervention : France, Belgique et RDC" },
] as const;

export const liveClocks = [
  { city: "Bruxelles", zone: "Europe/Brussels", code: "BRU" },
  { city: "Lille", zone: "Europe/Paris", code: "LIL" },
  { city: "Kinshasa", zone: "Africa/Kinshasa", code: "FIH" },
] as const;
