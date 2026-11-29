export const CATEGORIES = [
  {
    id: "criminal",
    label: "Criminal law",
    description:
      "Offences against people, property and public order, what happens if you are arrested or charged, bail, trial and sentencing, and the rights of suspects and victims.",
  },
  {
    id: "family",
    label: "Family law",
    description:
      "Marriage, divorce, children and custody, maintenance, adoption, domestic violence, and what happens to property when someone dies.",
  },
  {
    id: "employment",
    label: "Employment law",
    description:
      "Hiring and contracts of employment, wages, hours and leave, discrimination and harassment at work, dismissal and redundancy, and how workplace disputes are resolved.",
  },
  {
    id: "corporate",
    label: "Corporate law",
    description:
      "Setting up and running a business, company registration, directors' duties, shareholders, partnerships, and insolvency.",
  },
  {
    id: "property",
    label: "Property & tenancy",
    description:
      "Buying, selling and registering land, renting a home or business premises, landlord and tenant rights, deposits and eviction.",
  },
  {
    id: "contract",
    label: "Contract law",
    description:
      "When an agreement is legally binding, what each side must do, what happens when a contract is broken, and the remedies available.",
  },
  {
    id: "tax",
    label: "Taxation",
    description:
      "Income tax, VAT and other taxes, registering with the tax authority, filing and paying, penalties, and disputing an assessment.",
  },
  {
    id: "immigration",
    label: "Immigration",
    description:
      "Visas, residence and work permits, citizenship, the rights of foreign nationals, and removal or deportation.",
  },
  {
    id: "consumer",
    label: "Consumer protection",
    description:
      "Your rights when you buy goods or services, faulty products, refunds, unfair terms, and how to complain or claim.",
  },
  {
    id: "human_rights",
    label: "Human rights",
    description:
      "Constitutional rights and freedoms, equality and non-discrimination, privacy and data protection, and how to challenge abuse by public authorities.",
  },
  {
    id: "other",
    label: "Other / not sure",
    description:
      "Not sure which area applies? Describe what happened and it will be worked out for you.",
  },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];
export const CATEGORY_IDS = CATEGORIES.map((c) => c.id) as [CategoryId, ...CategoryId[]];

export function getCategory(id: string) {
  return CATEGORIES.find((c) => c.id === id);
}

export function categoryLabel(id: string): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? "Other";
}

/** Languages the assistant can answer in. Citations keep their official titles. */
export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "pt", label: "Português" },
  { code: "ar", label: "العربية" },
  { code: "sw", label: "Kiswahili" },
  { code: "hi", label: "हिन्दी" },
  { code: "zh", label: "中文" },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]["code"];
export const LANGUAGE_CODES = LANGUAGES.map((l) => l.code) as [LanguageCode, ...LanguageCode[]];

export function languageLabel(code: string): string {
  return LANGUAGES.find((l) => l.code === code)?.label ?? "English";
}
