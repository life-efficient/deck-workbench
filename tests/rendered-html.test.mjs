import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request("http://localhost/", { headers: { accept: "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

test("server renders the deck workbench shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /AI Teaching Deck Workbench/);
  assert.match(html, /Canonical Agenda/);
  assert.match(html, /Slide Notes/);
  assert.match(html, /Live Deck/);
  assert.match(html, /Export PowerPoint/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/);
});

test("filesystem tree contains ordered sections and React slides", async () => {
  const deck = new URL("../deck/", import.meta.url);
  const entries = (await readdir(deck, { withFileTypes: true })).filter(entry => entry.isDirectory() && /^\d{3}-/.test(entry.name));
  assert.equal(entries.length, 16);
  assert.equal(entries[0].name, "001-what-modern-ai-is");
  assert.equal(entries.at(-1).name, "016-responsible-and-effective-use-across-the-stack");
  const component = await readFile(new URL("../deck/001-what-modern-ai-is/000-section-introduction/Slide.tsx", import.meta.url), "utf8");
  const notes = await readFile(new URL("../deck/001-what-modern-ai-is/000-section-introduction/notes.md", import.meta.url), "utf8");
  assert.match(component, /SectionSlide/);
  assert.match(notes, /Core message/);
  assert.match(notes, /Visual and layout notes/);
});

test("fullscreen and fixed-ratio controls are present", async () => {
  const [component, css] = await Promise.all([
    readFile(new URL("../app/components/DeckWorkbench.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);
  assert.match(component, /event\.key === "Escape"/);
  assert.match(component, /ArrowRight/);
  assert.match(component, /ArrowLeft/);
  assert.match(component, /Export PowerPoint/);
  assert.match(css, /aspect-ratio:\s*16\/9/);
  assert.match(css, /container-type:\s*size/);
  assert.match(css, /\.fullscreen/);
});
