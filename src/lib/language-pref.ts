import { LANGUAGE_CODES } from "./categories";

/** Cookie holding the visitor's preferred answer language, set from the home page or Describe your problem. */
export const LANGUAGE_COOKIE = "lex_lang";

export function validLanguage(code: string | undefined | null): string | undefined {
  return code && (LANGUAGE_CODES as readonly string[]).includes(code) ? code : undefined;
}

/** Browser only: remember the language for a year. */
export function saveLanguage(code: string): void {
  if (!validLanguage(code)) return;
  document.cookie = `${LANGUAGE_COOKIE}=${code}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}
