// Shape of one language. Every language file is typed as `Dict`, so a missing
// key in Kazakh, Russian or English is a TypeScript error (FR-04, NFR-07).

import type { PageId } from "../router";
import type { ProjectId } from "../content/projects";
import type { SubjectId } from "../content/subjects";
import type { PhotoCategory, PhotoId } from "../content/photos";

export const LANGS = ["kk", "ru", "en"] as const;
export type Lang = (typeof LANGS)[number];

export interface PageMeta {
  /** Text for <title>, without the site name. */
  title: string;
  /** Text for <meta name="description">. */
  description: string;
}

export interface Dict {
  /** Language name written in that language, e.g. "Қазақша". */
  langName: string;
  /** Short label on the language switcher, e.g. "ҚАЗ". */
  langShort: string;
  siteName: string;
  meta: Record<PageId | "notFound", PageMeta>;
  nav: Record<PageId, string>;
  ui: {
    skipToContent: string;
    primaryNav: string;
    languageNav: string;
    openMenu: string;
    closeMenu: string;
    opensInNewTab: string;
    viewOnGitHub: string;
    teamProject: string;
    inProgress: string;
    lastUpdated: string;
    footerBuilt: string;
    privacyLink: string;
    sourceCode: string;
    photoPrev: string;
    photoNext: string;
    photoClose: string;
    /** "{n}" and "{total}" are replaced, e.g. "Photo 2 of 8". */
    photoCount: string;
  };
  home: {
    greeting: string;
    name: string;
    role: string;
    intro: string;
    ctaProjects: string;
    ctaContact: string;
    /** Alt text of the portrait (photos/portrait.*). */
    portraitAlt: string;
    factsTitle: string;
    facts: { value: string; label: string }[];
    exploreTitle: string;
    explore: Record<Exclude<PageId, "home">, string>;
    plansTitle: string;
    plansIntro: string;
    plans: { title: string; text: string }[];
  };
  education: {
    title: string;
    intro: string;
    timelineTitle: string;
    university: { period: string; name: string; program: string; text: string };
    school: { period: string; name: string; text: string };
    subjectsTitle: string;
    subjectsIntro: string;
    subjectsNowTitle: string;
    subjectsDoneTitle: string;
    subjects: Record<SubjectId, { name: string; text: string }>;
    courseworkTitle: string;
    courseworkText: string;
    languagesTitle: string;
    languages: { name: string; level: string; note: string }[];
  };
  projects: {
    title: string;
    intro: string;
    skillsTitle: string;
    items: Record<ProjectId, { title: string; text: string }>;
    note: string;
  };
  life: {
    title: string;
    intro: string;
    sportTitle: string;
    achievements: { value: string; title: string; text: string }[];
    blogTitle: string;
    blogText: string;
    codeTitle: string;
    codeText: string;
    galleryTitle: string;
    galleryIntro: string;
    galleryTabs: Record<PhotoCategory, string>;
    /** Caption and alt text of every gallery photo (ids from tools/photos.py). */
    captions: Record<PhotoId, string>;
  };
  contact: {
    title: string;
    intro: string;
    channelsTitle: string;
    telegramText: string;
    githubText: string;
    formTitle: string;
    formIntro: string;
    fields: { name: string; reply: string; replyHint: string; message: string; messageHint: string };
    submit: string;
    sending: string;
    success: string;
    failure: string;
    rateLimited: string;
    errors: {
      nameRequired: string;
      nameTooLong: string;
      replyTooLong: string;
      messageTooShort: string;
      messageTooLong: string;
    };
    privacyTitle: string;
    privacy: string[];
  };
  notFound: { title: string; text: string; back: string };
}
