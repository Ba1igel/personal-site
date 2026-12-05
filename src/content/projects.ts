// Language-independent project data. Names of technologies are not translated;
// titles and descriptions live in the language files under projects.items.
// Every entry was checked against the public repository it links to.

export const PROJECT_IDS = [
  "lms",
  "shortener",
  "agro",
  "medbase",
  "copywriter",
  "paintBot",
  "expenses",
  "roomChecker",
] as const;
export type ProjectId = (typeof PROJECT_IDS)[number];

export interface Project {
  id: ProjectId;
  repo: string;
  stack: string[];
  team?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: "lms",
    repo: "https://github.com/Ba1igel/lms_system",
    stack: ["Go", "PostgreSQL", "JWT", "Swagger", "Docker"],
  },
  {
    id: "shortener",
    repo: "https://github.com/Ba1igel/URL_SHORTENER",
    stack: ["Go", "PostgreSQL", "Redis", "Docker"],
  },
  {
    id: "agro",
    repo: "https://github.com/Ba1igel/agro_subsidy",
    stack: ["Go", "Kafka", "Python", "nginx", "Docker"],
  },
  {
    id: "medbase",
    repo: "https://github.com/Theleriz/Hospital-Ward-Management",
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    team: true,
  },
  {
    id: "copywriter",
    repo: "https://github.com/Ba1igel/ai_gen_project",
    stack: ["Python", "Streamlit", "OpenAI API"],
  },
  {
    id: "paintBot",
    repo: "https://github.com/Ba1igel/Center_of_colors",
    stack: ["Python", "Telegram Bot API", "Gemini API"],
  },
  {
    id: "expenses",
    repo: "https://github.com/Ba1igel/expense-tracker",
    stack: ["Python", "pytest", "mypy"],
  },
  {
    id: "roomChecker",
    repo: "https://github.com/Ba1igel/smart-campus-room-checker",
    stack: ["JavaScript", "node:test"],
  },
];

export const SKILLS = [
  "Go",
  "Python",
  "JavaScript",
  "TypeScript",
  "React",
  "C++",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Kafka",
  "Git",
  "REST API",
];

export const GITHUB_URL = "https://github.com/Ba1igel";
export const REPO_URL = `${GITHUB_URL}/personal-site`;
export const TELEGRAM_URL = "https://t.me/Bakajanaia";
export const TELEGRAM_HANDLE = "@Bakajanaia";
