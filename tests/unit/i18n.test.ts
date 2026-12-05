import { describe, expect, it } from "vitest";
import { PROJECT_IDS } from "../../src/content/projects";
import { browserLang, DICTS, isLang, LANGS } from "../../src/i18n";

type Leaf = { path: string; value: string };

function leaves(value: unknown, path = ""): Leaf[] {
  if (typeof value === "string") return [{ path, value }];
  if (Array.isArray(value)) return value.flatMap((v, i) => leaves(v, `${path}[${i}]`));
  if (value && typeof value === "object")
    return Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
  return [];
}

const en = leaves(DICTS.en);

// Strings that are correctly the same in every language: names, brands, numbers, CEFR levels.
const SAME_EVERYWHERE = /^(LMS System|URL Shortener|Expense Tracker|Smart Campus Room Checker|8|2×|6|[ABC][12])$/;

describe("translations (AC-05, T-03)", () => {
  it.each(LANGS)("%s has exactly the same keys and array lengths as English", (lang) => {
    expect(leaves(DICTS[lang]).map((l) => l.path)).toEqual(en.map((l) => l.path));
  });

  it.each(LANGS)("%s has no empty strings", (lang) => {
    const empty = leaves(DICTS[lang]).filter((l) => l.value.trim() === "");
    expect(empty).toEqual([]);
  });

  it.each(["kk", "ru"] as const)("%s has no text left untranslated from English", (lang) => {
    const byPath = new Map(leaves(DICTS[lang]).map((l) => [l.path, l.value]));
    const untranslated = en.filter((l) => byPath.get(l.path) === l.value && !SAME_EVERYWHERE.test(l.value));
    expect(untranslated).toEqual([]);
  });

  it("Kazakh text uses Kazakh-specific letters (sanity check that it is not Russian)", () => {
    const kkText = leaves(DICTS.kk).map((l) => l.value).join(" ");
    expect(kkText).toMatch(/[әғқңөұүһі]/i);
  });

  it("every page has a title and a description in every language (FR-05)", () => {
    for (const lang of LANGS) {
      for (const [page, meta] of Object.entries(DICTS[lang].meta)) {
        expect(meta.title.length, `${lang}.${page}.title`).toBeGreaterThan(5);
        expect(meta.description.length, `${lang}.${page}.description`).toBeGreaterThan(30);
      }
    }
  });
});

describe("language detection (US-02)", () => {
  it("recognises supported languages only", () => {
    expect(isLang("kk")).toBe(true);
    expect(isLang("kz")).toBe(false);
    expect(isLang(undefined)).toBe(false);
  });

  it("picks the first supported language from the browser list", () => {
    expect(browserLang(["de-DE", "ru-RU", "en"])).toBe("ru");
    expect(browserLang(["kk-KZ"])).toBe("kk");
    expect(browserLang(["fr", "de"])).toBeNull();
  });
});

describe("facts stay true (review R-9)", () => {
  it("the projects count on the home page equals the projects listed", () => {
    for (const lang of LANGS) {
      expect(DICTS[lang].home.facts[1]?.value, lang).toBe(String(PROJECT_IDS.length));
    }
  });
});
