// Speciality subjects shown on the Education page (general-education subjects
// such as history, languages and PE are left out). Names and descriptions are
// translated in the language files (education.subjects). Grades are never shown.

export const SUBJECT_IDS = [
  // 5th semester (autumn 2026), in progress
  "softwareEngineering",
  "basicsIS",
  "businessIS",
  "cybersecurity",
  "devops",
  // completed
  "programming1",
  "programming2",
  "discrete",
  "ads",
  "databases",
  "statistics",
  "computerArchitecture",
  "oop",
  "networks",
  "web",
  "cloud",
] as const;
export type SubjectId = (typeof SUBJECT_IDS)[number];

/** Subjects running this semester: listed in their own group. */
export const SUBJECTS_IN_PROGRESS: readonly SubjectId[] = [
  "softwareEngineering",
  "basicsIS",
  "businessIS",
  "cybersecurity",
  "devops",
];

/** Public course repositories that back a subject. */
export const SUBJECT_REPOS: Partial<Record<SubjectId, string>> = {
  ads: "https://github.com/Ba1igel/ADS",
  web: "https://github.com/Ba1igel/Web-Dev",
  cloud: "https://github.com/Ba1igel/Cloud-AI-Transformation-Freedom",
};
