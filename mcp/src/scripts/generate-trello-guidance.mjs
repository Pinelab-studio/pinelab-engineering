import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { includedDocuments } from "../included-documents.ts";

/**
 * Validate documentation inclusions and bundle only the Kanban guidance for Trello discovery.
 * Runs before checks/tests and during Wrangler builds; output is generated, not committed.
 * Paths use import.meta.url so generation does not depend on the invoking shell's cwd.
 */
const root = new URL("../../../docs/", import.meta.url);
const generated = new URL("../generated/", import.meta.url);
const articles = [];
for (const folder of ["workflow", "workflow/references", "best-practices", "recipes"]) {
  for (const file of (await readdir(new URL(folder, root))).sort()) {
    if (!file.endsWith(".md")) continue;
    articles.push({
      id: `${folder}/${file.slice(0, -3)}`,
      text: await readFile(new URL(`${folder}/${file}`, root), "utf8"),
    });
  }
}
// Keep checking all source docs even though the Worker only serves Trello guidance.
for (const article of articles) includedDocuments(article, articles);
const kanban = articles.find(({ id }) => id === "workflow/pinelab-trello-kanban");
if (!kanban) throw new Error("Missing Pinelab Trello Kanban guidance");
const guidance = includedDocuments(kanban, articles).map(({ text }) => text).join("\n\n---\n\n");
await mkdir(generated, { recursive: true });
await writeFile(new URL("trello-guidance.json", generated), JSON.stringify(guidance) + "\n");
