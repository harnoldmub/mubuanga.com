/**
 * Configuration centralisée du formulaire conversationnel de demande de devis.
 * Les montants, devises, délais et types de projets sont modifiables ici.
 */

export type Currency = "EUR" | "USD";

export const PROJECT_TYPES = [
  {
    key: "A",
    id: "site-internet",
    label: "Un site internet",
    serviceId: "sites-internet",
    placeholder:
      "Je souhaite créer un site pour présenter mon entreprise, mes services et permettre à mes clients de me contacter...",
  },
  {
    key: "B",
    id: "boutique-en-ligne",
    label: "Une boutique en ligne",
    serviceId: "e-commerce",
    placeholder:
      "Je souhaite lancer une boutique en ligne avec paiement sécurisé, gestion des commandes et catalogue...",
  },
  {
    key: "C",
    id: "application-web-mobile",
    label: "Une application web ou mobile",
    serviceId: "applications-plateformes",
    placeholder:
      "Je souhaite développer une application permettant à mes clients de réserver et de payer en ligne...",
  },
  {
    key: "D",
    id: "logiciel-gestion",
    label: "Un logiciel de gestion",
    serviceId: "logiciels-gestion",
    placeholder:
      "Je souhaite un outil interne (back-office, CRM ou tableau de bord) pour centraliser nos opérations...",
  },
  {
    key: "E",
    id: "solution-ia",
    label: "Une solution avec de l'intelligence artificielle",
    serviceId: "intelligence-artificielle",
    placeholder:
      "Je souhaite intégrer un assistant IA, automatiser le traitement de demandes ou exploiter nos données...",
  },
  {
    key: "F",
    id: "refonte",
    label: "La refonte d'un projet existant",
    serviceId: "conseil-pilotage",
    placeholder:
      "Voici mon site actuel (vous pouvez coller l'URL ici) et les éléments que j'aimerais améliorer...",
  },
  {
    key: "G",
    id: "autre",
    label: "Autre chose",
    serviceId: "conseil-pilotage",
    placeholder:
      "Décrivez librement votre idée, vos objectifs et le contexte de votre projet...",
  },
] as const;

export type ProjectTypeId = (typeof PROJECT_TYPES)[number]["id"];

export const DEADLINES = [
  { key: "A", id: "asap", label: "Dès que possible" },
  { key: "B", id: "less-than-1-month", label: "Dans moins d'un mois" },
  { key: "C", id: "1-to-3-months", label: "Dans 1 à 3 mois" },
  { key: "D", id: "more-than-3-months", label: "Dans plus de 3 mois" },
  { key: "E", id: "exploring", label: "Je suis encore en phase de réflexion" },
] as const;

export type DeadlineId = (typeof DEADLINES)[number]["id"];

export const BUDGET_RANGES: Record<
  Currency,
  readonly { key: string; id: string; label: string }[]
> = {
  EUR: [
    { key: "A", id: "lt-500", label: "Moins de 500 €" },
    { key: "B", id: "500-1000", label: "Entre 500 et 1 000 €" },
    { key: "C", id: "1000-2500", label: "Entre 1 000 et 2 500 €" },
    { key: "D", id: "2500-5000", label: "Entre 2 500 et 5 000 €" },
    { key: "E", id: "5000-10000", label: "Entre 5 000 et 10 000 €" },
    { key: "F", id: "gt-10000", label: "Plus de 10 000 €" },
    { key: "G", id: "need-advice", label: "J'ai besoin de vos conseils" },
  ],
  USD: [
    { key: "A", id: "lt-500", label: "Moins de 550 $" },
    { key: "B", id: "500-1000", label: "Entre 550 et 1 100 $" },
    { key: "C", id: "1000-2500", label: "Entre 1 100 et 2 700 $" },
    { key: "D", id: "2500-5000", label: "Entre 2 700 et 5 500 $" },
    { key: "E", id: "5000-10000", label: "Entre 5 500 et 11 000 $" },
    { key: "F", id: "gt-10000", label: "Plus de 11 000 $" },
    { key: "G", id: "need-advice", label: "J'ai besoin de vos conseils" },
  ],
};

export const QUOTE_STATUSES = [
  "Nouveau",
  "Contacté",
  "Devis envoyé",
  "Accepté",
  "Refusé",
  "Archivé",
] as const;

export type QuoteStatus = (typeof QUOTE_STATUSES)[number];

export type CountryDial = {
  iso: string;
  name: string;
  dial: string;
  placeholder: string;
};

/**
 * Pays prioritaires en tête (+33 France, +32 Belgique, +243 RDC), suivis
 * des principaux pays francophones et internationaux.
 */
export const COUNTRIES: readonly CountryDial[] = [
  { iso: "FR", name: "France", dial: "+33", placeholder: "6 12 34 56 78" },
  { iso: "BE", name: "Belgique", dial: "+32", placeholder: "470 12 34 56" },
  { iso: "CD", name: "RD Congo", dial: "+243", placeholder: "81 234 56 78" },
  { iso: "CH", name: "Suisse", dial: "+41", placeholder: "79 123 45 67" },
  { iso: "LU", name: "Luxembourg", dial: "+352", placeholder: "621 123 456" },
  { iso: "CA", name: "Canada", dial: "+1", placeholder: "514 123 4567" },
  { iso: "US", name: "États-Unis", dial: "+1", placeholder: "202 555 0143" },
  { iso: "GB", name: "Royaume-Uni", dial: "+44", placeholder: "7700 900123" },
  { iso: "AE", name: "Émirats arabes unis", dial: "+971", placeholder: "50 123 4567" },
  { iso: "CG", name: "Congo-Brazzaville", dial: "+242", placeholder: "06 123 45 67" },
  { iso: "CI", name: "Côte d'Ivoire", dial: "+225", placeholder: "07 12 34 56 78" },
  { iso: "SN", name: "Sénégal", dial: "+221", placeholder: "77 123 45 67" },
  { iso: "CM", name: "Cameroun", dial: "+237", placeholder: "6 71 23 45 67" },
  { iso: "MA", name: "Maroc", dial: "+212", placeholder: "6 12 34 56 78" },
  { iso: "TN", name: "Tunisie", dial: "+216", placeholder: "20 123 456" },
  { iso: "DZ", name: "Algérie", dial: "+213", placeholder: "551 23 45 67" },
  { iso: "DE", name: "Allemagne", dial: "+49", placeholder: "151 23456789" },
  { iso: "ES", name: "Espagne", dial: "+34", placeholder: "612 34 56 78" },
  { iso: "IT", name: "Italie", dial: "+39", placeholder: "312 345 6789" },
  { iso: "NL", name: "Pays-Bas", dial: "+31", placeholder: "6 12345678" },
  { iso: "PT", name: "Portugal", dial: "+351", placeholder: "912 345 678" },
  { iso: "RW", name: "Rwanda", dial: "+250", placeholder: "788 123 456" },
  { iso: "GA", name: "Gabon", dial: "+241", placeholder: "07 12 34 56" },
  { iso: "BJ", name: "Bénin", dial: "+229", placeholder: "97 12 34 56" },
  { iso: "TG", name: "Togo", dial: "+228", placeholder: "90 12 34 56" },
  { iso: "KE", name: "Kenya", dial: "+254", placeholder: "712 345678" },
  { iso: "ZA", name: "Afrique du Sud", dial: "+27", placeholder: "82 123 4567" },
  { iso: "NG", name: "Nigeria", dial: "+234", placeholder: "802 123 4567" },
  { iso: "AO", name: "Angola", dial: "+244", placeholder: "923 123 456" },
  { iso: "BR", name: "Brésil", dial: "+55", placeholder: "11 91234 5678" },
  { iso: "CN", name: "Chine", dial: "+86", placeholder: "138 0013 8000" },
  { iso: "JP", name: "Japon", dial: "+81", placeholder: "90 1234 5678" },
  { iso: "AU", name: "Australie", dial: "+61", placeholder: "412 345 678" },
];

export const SERVICE_TO_PROJECT_TYPE: Record<string, ProjectTypeId> = {
  "sites-internet": "site-internet",
  "sites-premium": "site-internet",
  "applications-plateformes": "application-web-mobile",
  "applications": "application-web-mobile",
  "e-commerce": "boutique-en-ligne",
  "logiciels-gestion": "logiciel-gestion",
  "back-office": "logiciel-gestion",
  "intelligence-artificielle": "solution-ia",
  "experiences": "solution-ia",
  "conseil-pilotage": "refonte",
};
