// Builds the submission PDFs from Markdown: node tools/build-pdf.mjs
//   submission/01_Report.pdf       ← docs/01..09 + title page
//   submission/03_AI_Evidence.pdf  ← docs/ai-evidence/*.md
// Markdown → HTML (marked), ```mermaid blocks and .mmd files → diagrams (mermaid,
// rendered in the browser), HTML → PDF with Playwright's Chrome.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";
import { marked } from "marked";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const docs = join(root, "docs");
const out = join(root, "submission");
mkdirSync(out, { recursive: true });

const escapeHtml = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);

// ```mermaid fences become <pre class="mermaid">; {{mmd:file}} inlines a diagram source file.
marked.use({
  renderer: {
    code({ text, lang }) {
      if (lang === "mermaid") return `<pre class="mermaid">${escapeHtml(text)}</pre>`;
      return false;
    },
  },
});

function mdToHtml(file) {
  let md = readFileSync(file, "utf8");
  md = md.replace(/\{\{mmd:([^}]+)\}\}/g, (_, f) => "```mermaid\n" + readFileSync(join(docs, f.trim()), "utf8") + "\n```");
  // Anything still written as {{NAME}} is filled in after deployment; show it clearly in a draft.
  md = md.replace(/\{\{([A-Z_]+)\}\}/g, (_, name) => {
    console.warn(`placeholder left: {{${name}}} in ${file}`);
    return `<mark>[pending: ${name}]</mark>`;
  });
  return marked.parse(md);
}

const css = `
  @page { size: A4; margin: 18mm 16mm 18mm 16mm; }
  * { box-sizing: border-box; }
  body { font-family: "Segoe UI", Arial, sans-serif; font-size: 10.5pt; line-height: 1.45; color: #111; }
  h1 { font-size: 19pt; margin: 0 0 10pt; padding-bottom: 4pt; border-bottom: 2px solid #e0782a; page-break-before: always; }
  h1.first, .title + h1 { page-break-before: avoid; }
  h2 { font-size: 13.5pt; margin: 16pt 0 6pt; color: #b2561a; }
  h3 { font-size: 11.5pt; margin: 12pt 0 4pt; }
  table { border-collapse: collapse; width: 100%; margin: 6pt 0 10pt; font-size: 9pt; page-break-inside: auto; }
  tr { page-break-inside: avoid; }
  th, td { border: 1px solid #bbb; padding: 3pt 5pt; vertical-align: top; text-align: left; }
  th { background: #f3e5d8; }
  code { font-family: Consolas, monospace; font-size: 9pt; background: #f4f4f4; padding: 0 2pt; }
  pre { background: #f6f6f6; border: 1px solid #ddd; padding: 6pt; white-space: pre-wrap; font-size: 8.5pt; page-break-inside: auto; }
  pre code { background: none; padding: 0; }
  pre.mermaid { background: #fff; border: none; text-align: center; page-break-inside: avoid; }
  img { max-width: 100%; page-break-inside: avoid; }
  img.screenshot { border: 1px solid #ccc; }
  td img { max-height: 115mm; width: auto; border: 1px solid #ccc; }
  blockquote { margin: 6pt 0; padding: 4pt 10pt; border-left: 3px solid #e0782a; background: #fbf5ef; }
  .title { height: 250mm; display: flex; flex-direction: column; justify-content: center; }
  .title h1 { border: none; font-size: 26pt; page-break-before: avoid; }
  .title .sub { font-size: 14pt; color: #b2561a; margin-bottom: 30pt; }
  .title table { width: auto; font-size: 11pt; }
  .title td { border: none; padding: 3pt 14pt 3pt 0; }
  .toc li { margin: 2pt 0; }
`;

async function buildPdf({ title, files, outFile, titlePage }) {
  const body = files.map((f) => mdToHtml(f)).join("\n");
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title>
<base href="${pathToFileURL(docs).href}/">
<style>${css}</style></head><body>${titlePage ?? ""}${body}
<script src="${pathToFileURL(join(root, "node_modules/mermaid/dist/mermaid.min.js")).href}"></script>
<script>
  mermaid.initialize({ startOnLoad: false, theme: "neutral", securityLevel: "loose", flowchart: { htmlLabels: true } });
  mermaid.run({ querySelector: "pre.mermaid" }).then(() => { document.body.dataset.ready = "1"; })
    .catch((e) => { document.body.dataset.ready = "error: " + e.message; });
  if (!document.querySelector("pre.mermaid")) document.body.dataset.ready = "1";
</script></body></html>`;
  const htmlFile = outFile.replace(/\.pdf$/, ".html");
  writeFileSync(htmlFile, html);

  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage();
  await page.goto(pathToFileURL(htmlFile).href);
  await page.waitForFunction(() => document.body.dataset.ready, null, { timeout: 60_000 });
  const ready = await page.evaluate(() => document.body.dataset.ready);
  if (ready !== "1") throw new Error(`${title}: ${ready}`);
  await page.pdf({
    path: outFile,
    format: "A4",
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="font-size:8px;width:100%;text-align:center;color:#777">${escapeHtml(title)} · <span class="pageNumber"></span> / <span class="totalPages"></span></div>`,
    margin: { top: "16mm", bottom: "16mm", left: "14mm", right: "14mm" },
  });
  await browser.close();
  console.log("written", outFile);
}

// tools/submission.json is git-ignored (it holds the student ID); copy submission.example.json to create it.
const meta = JSON.parse(readFileSync(join(root, "tools", "submission.json"), "utf8"));
const titleTable = (rows) =>
  `<table>${rows.map(([k, v]) => `<tr><td><b>${escapeHtml(k)}</b></td><td>${escapeHtml(v)}</td></tr>`).join("")}</table>`;
const commonRows = [
  ["Student", meta.student],
  ["Student ID", meta.studentId],
  ["Programme", meta.programme],
  ["Course", meta.course],
  ["Lecturer", meta.lecturer],
  ["Lectures", meta.lectures],
  ["Public URL", meta.url],
  ["Repository", meta.repo],
  ["AI tools", meta.aiTools],
  ["Date", meta.date],
];

const reportFiles = readdirSync(docs)
  .filter((f) => /^\d\d-.*\.md$/.test(f))
  .sort()
  .map((f) => join(docs, f));

const which = process.argv[2] ?? "all";
if (which === "all" || which === "report") {
  await buildPdf({
    title: "01_Report — TSIS #01 Personal Website — Baigel Chinaliyev",
    files: reportFiles,
    outFile: join(out, "01_Report.pdf"),
    titlePage: `<section class="title"><h1>Vibe-Coded Personal Website</h1>
      <div class="sub">Software Engineering · Teacher-Supervised Individual Study #01 · Report</div>${titleTable(commonRows)}</section>`,
  });
}
if (which === "all" || which === "evidence") {
  const evidenceDir = join(docs, "ai-evidence");
  await buildPdf({
    title: "03_AI_Evidence — TSIS #01 — Baigel Chinaliyev",
    files: readdirSync(evidenceDir).filter((f) => f.endsWith(".md")).sort().map((f) => join(evidenceDir, f)),
    outFile: join(out, "03_AI_Evidence.pdf"),
    titlePage: `<section class="title"><h1>AI Evidence</h1>
      <div class="sub">Exact prompts, complete responses and evaluation · TSIS #01</div>${titleTable(commonRows)}</section>`,
  });
}
