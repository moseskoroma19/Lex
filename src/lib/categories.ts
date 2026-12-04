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

/** Languages the assistant can answer in: English first, then the most widely spoken languages A to Z. Citations keep their official titles. */
export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "af", label: "Afrikaans" },
  { code: "ak", label: "Akan (Twi)" },
  { code: "sq", label: "Albanian (Shqip)" },
  { code: "am", label: "Amharic (አማርኛ)" },
  { code: "ar", label: "Arabic (العربية)" },
  { code: "hy", label: "Armenian (Հայերեն)" },
  { code: "az", label: "Azerbaijani (Azərbaycanca)" },
  { code: "bn", label: "Bengali (বাংলা)" },
  { code: "bg", label: "Bulgarian (Български)" },
  { code: "my", label: "Burmese (မြန်မာ)" },
  { code: "yue", label: "Cantonese (粵語)" },
  { code: "ca", label: "Catalan (Català)" },
  { code: "zh", label: "Chinese (Mandarin) (中文)" },
  { code: "hr", label: "Croatian (Hrvatski)" },
  { code: "cs", label: "Czech (Čeština)" },
  { code: "da", label: "Danish (Dansk)" },
  { code: "nl", label: "Dutch (Nederlands)" },
  { code: "ee", label: "Ewe (Eʋegbe)" },
  { code: "tl", label: "Filipino" },
  { code: "fi", label: "Finnish (Suomi)" },
  { code: "fr", label: "French (Français)" },
  { code: "gaa", label: "Ga (Gã)" },
  { code: "ka", label: "Georgian (ქართული)" },
  { code: "de", label: "German (Deutsch)" },
  { code: "el", label: "Greek (Ελληνικά)" },
  { code: "gu", label: "Gujarati (ગુજરાતી)" },
  { code: "ht", label: "Haitian Creole (Kreyòl ayisyen)" },
  { code: "ha", label: "Hausa" },
  { code: "he", label: "Hebrew (עברית)" },
  { code: "hi", label: "Hindi (हिन्दी)" },
  { code: "hu", label: "Hungarian (Magyar)" },
  { code: "ig", label: "Igbo" },
  { code: "id", label: "Indonesian (Bahasa Indonesia)" },
  { code: "it", label: "Italian (Italiano)" },
  { code: "ja", label: "Japanese (日本語)" },
  { code: "jv", label: "Javanese (Basa Jawa)" },
  { code: "kn", label: "Kannada (ಕನ್ನಡ)" },
  { code: "kk", label: "Kazakh (Қазақша)" },
  { code: "km", label: "Khmer (ខ្មែរ)" },
  { code: "rw", label: "Kinyarwanda (Ikinyarwanda)" },
  { code: "ko", label: "Korean (한국어)" },
  { code: "ku", label: "Kurdish (Kurdî)" },
  { code: "lo", label: "Lao (ລາວ)" },
  { code: "ln", label: "Lingala (Lingála)" },
  { code: "ms", label: "Malay (Bahasa Melayu)" },
  { code: "ml", label: "Malayalam (മലയാളം)" },
  { code: "mr", label: "Marathi (मराठी)" },
  { code: "ne", label: "Nepali (नेपाली)" },
  { code: "pcm", label: "Nigerian Pidgin (Naijá)" },
  { code: "no", label: "Norwegian (Norsk)" },
  { code: "om", label: "Oromo (Afaan Oromoo)" },
  { code: "ps", label: "Pashto (پښتو)" },
  { code: "fa", label: "Persian (فارسی)" },
  { code: "pl", label: "Polish (Polski)" },
  { code: "pt", label: "Portuguese (Português)" },
  { code: "pa", label: "Punjabi (ਪੰਜਾਬੀ)" },
  { code: "ro", label: "Romanian (Română)" },
  { code: "ru", label: "Russian (Русский)" },
  { code: "sr", label: "Serbian (Српски)" },
  { code: "sn", label: "Shona (chiShona)" },
  { code: "si", label: "Sinhala (සිංහල)" },
  { code: "sk", label: "Slovak (Slovenčina)" },
  { code: "so", label: "Somali (Soomaali)" },
  { code: "es", label: "Spanish (Español)" },
  { code: "sw", label: "Swahili (Kiswahili)" },
  { code: "sv", label: "Swedish (Svenska)" },
  { code: "ta", label: "Tamil (தமிழ்)" },
  { code: "te", label: "Telugu (తెలుగు)" },
  { code: "th", label: "Thai (ไทย)" },
  { code: "ti", label: "Tigrinya (ትግርኛ)" },
  { code: "tr", label: "Turkish (Türkçe)" },
  { code: "uk", label: "Ukrainian (Українська)" },
  { code: "ur", label: "Urdu (اردو)" },
  { code: "uz", label: "Uzbek (Oʻzbekcha)" },
  { code: "vi", label: "Vietnamese (Tiếng Việt)" },
  { code: "wo", label: "Wolof" },
  { code: "xh", label: "Xhosa (isiXhosa)" },
  { code: "yo", label: "Yoruba (Yorùbá)" },
  { code: "zu", label: "Zulu (isiZulu)" },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]["code"];
export const LANGUAGE_CODES = LANGUAGES.map((l) => l.code) as [LanguageCode, ...LanguageCode[]];

export function languageLabel(code: string): string {
  return LANGUAGES.find((l) => l.code === code)?.label ?? "English";
}
