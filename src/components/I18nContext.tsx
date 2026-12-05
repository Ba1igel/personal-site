import { createContext, useContext, type ReactNode } from "react";
import { DICTS, type Dict, type Lang } from "../i18n";

interface I18n {
  lang: Lang;
  t: Dict;
}

const Ctx = createContext<I18n>({ lang: "en", t: DICTS.en });

export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <Ctx.Provider value={{ lang, t: DICTS[lang] }}>{children}</Ctx.Provider>;
}

export function useI18n(): I18n {
  return useContext(Ctx);
}
