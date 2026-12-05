import { describe, expect, it } from "vitest";
import { LANGS } from "../../src/i18n";
import { PAGES, parsePath, pathFor } from "../../src/router";

describe("router (FR-03, FR-04)", () => {
  it("builds and parses every page in every language", () => {
    for (const lang of LANGS) {
      for (const page of PAGES) {
        expect(parsePath(pathFor(lang, page))).toEqual({ lang, page });
      }
    }
  });

  it("treats the bare root as home without a language (redirected by App)", () => {
    expect(parsePath("/")).toEqual({ lang: null, page: "home" });
  });

  it("accepts a trailing slash, index.html and upper-case slugs", () => {
    expect(parsePath("/ru/projects/")).toEqual({ lang: "ru", page: "projects" });
    expect(parsePath("/kk/index.html")).toEqual({ lang: "kk", page: "home" });
    expect(parsePath("/en/Contact")).toEqual({ lang: "en", page: "contact" });
  });

  it("returns notFound for unknown pages and languages (AC-12)", () => {
    expect(parsePath("/en/blog")).toEqual({ lang: "en", page: "notFound" });
    expect(parsePath("/en/projects/extra")).toEqual({ lang: "en", page: "notFound" });
    expect(parsePath("/de/")).toEqual({ lang: null, page: "notFound" });
  });
});
