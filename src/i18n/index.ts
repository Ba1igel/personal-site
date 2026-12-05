import { en } from "./en";
import { kk } from "./kk";
import { ru } from "./ru";
import { LANGS, type Dict, type Lang } from "./types";

export { LANGS, type Dict, type Lang };

export const DICTS: Record<Lang, Dict> = { kk, ru, en };

/** BCP 47 tags for <html lang> and hreflang. Kazakh is "kk". */
export const HTML_LANG: Record<Lang, string> = { kk: "kk", ru: "ru", en: "en" };

export const DEFAULT_LANG: Lang = "en";
const STORAGE_KEY = "lang";

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (LANGS as readonly string[]).includes(value);
}

/** Language remembered from an earlier visit, if storage is available. */
export function storedLang(): Lang | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return isLang(value) ? value : null;
  } catch {
    return null;
  }
}

export function rememberLang(lang: Lang): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Private mode or storage disabled: the language is still in the URL.
  }
}

/** First supported language in the browser's list, e.g. "ru-RU" → "ru". */
export function browserLang(languages: readonly string[]): Lang | null {
  for (const tag of languages) {
    const base = tag.toLowerCase().split("-")[0];
    if (isLang(base)) return base;
  }
  return null;
}

/** Language for a visit to "/": the stored choice, then the browser, then English. */
export function preferredLang(languages: readonly string[] = navigator.languages ?? []): Lang {
  return storedLang() ?? browserLang(languages) ?? DEFAULT_LANG;
}
