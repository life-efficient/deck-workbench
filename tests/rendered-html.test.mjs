import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request("http://localhost/", { headers: { accept: "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

test("server renders the three deck columns and selector", async () => {
  const response = await render(); assert.equal(response.status, 200); const html = await response.text();
  assert.match(html, /Outline/); assert.match(html, /Notes/); assert.match(html, /Slides/); assert.match(html, /Select deck/); assert.match(html, /Export PowerPoint/);
  assert.match(html, /Applied Ethical AI/); assert.match(html, /Practical AI Literacy/);
  assert.match(html, /Slides ·/); assert.match(html, />36<\/span>/);
  assert.doesNotMatch(html, /changes refresh automatically|coverage points/);
});

test("multiple decks use hierarchical sparse ordering and React slides", async () => {
  const decks = (await readdir(new URL("../decks/", import.meta.url), { withFileTypes: true })).filter(entry => entry.isDirectory());
  assert.deepEqual(decks.map(entry => entry.name), ["010-applied-ethical-ai", "020-demo-ai-literacy"]);
  const sections = (await readdir(new URL("../decks/010-applied-ethical-ai/section-notes/", import.meta.url), { withFileTypes: true })).filter(entry => entry.isDirectory() && /^\d{3}-/.test(entry.name));
  assert.equal(sections.length, 16); assert.equal(sections[0].name, "010-what-modern-ai-is");
  const slides = await readdir(new URL("../decks/010-applied-ethical-ai/section-notes/010-what-modern-ai-is/slides/", import.meta.url));
  assert.deepEqual(slides.slice(0, 3), ["010-ai-turns-one-thing-into-another", "020-when-rules-are-hard-to-write-systems-learn", "030-the-modern-model-stack"]);
  const component = await readFile(new URL("../decks/010-applied-ethical-ai/section-notes/010-what-modern-ai-is/slides/010-ai-turns-one-thing-into-another/Slide.tsx", import.meta.url), "utf8");
  assert.match(component, /ProcessSlide/);
});

test("deck-specific covers and reusable framing slides surround every outline", async () => {
  const [intro, outro, component] = await Promise.all([
    readFile(new URL("../decks/010-applied-ethical-ai/intro.tsx", import.meta.url), "utf8"),
    readFile(new URL("../decks/010-applied-ethical-ai/outro.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/DeckWorkbench.tsx", import.meta.url), "utf8"),
  ]);
  assert.match(intro, /Applied Ethical AI/); assert.match(outro, /Questions and discussion/);
  assert.match(component, /sharedSlides\("pre-outline"\)/); assert.match(component, /sharedSlides\("pre-outro"\)/); assert.match(component, /activeDeck\.intro/); assert.match(component, /activeDeck\.outro/);
  assert.equal((await readdir(new URL("../shared-slides/pre-outline/", import.meta.url))).length, 3);
});

test("fixed-ratio React slides, themes, and fullscreen controls are present", async () => {
  const [component, css] = await Promise.all([readFile(new URL("../app/components/DeckWorkbench.tsx", import.meta.url), "utf8"), readFile(new URL("../app/globals.css", import.meta.url), "utf8")]);
  assert.match(component, /event\.key === "Escape"/); assert.match(component, /ArrowRight/); assert.match(component, /react-markdown/); assert.match(component, /Deck style settings/);
  assert.match(component, /buildStep < buildMax/); assert.match(component, /SlidePlayback enabled/); assert.match(component, /advance\(-1\)/);
  assert.match(component, /fs-carousel-zone/); assert.match(component, /Go to slide/);
  assert.match(css, /width:1600px/); assert.match(css, /height:900px/); assert.match(css, /transform-origin:top left/); assert.match(css, /container-type:size/); assert.match(css, /\.text-h1/); assert.match(css, /\.text-eyebrow/); assert.match(css, /\.text-b2/); assert.match(css, /data-deck-palette="ocean"/); assert.match(css, /data-deck-font="editorial"/);
  assert.match(css, /\.deck-panel \{[^}]*flex:1 1 auto/);
  assert.match(css, /\.reveal-fragment\.is-hidden/);
  assert.match(css, /\.fs-carousel-zone:hover \.fs-carousel/);
});

test("shared layouts use numbered progressive reveal fragments", async () => {
  const canvas = await readFile(new URL("../app/components/SlideCanvas.tsx", import.meta.url), "utf8");
  assert.match(canvas, /export function Reveal/); assert.match(canvas, /PlaybackContext/);
  assert.match(canvas, /ProcessSlide[\s\S]*Reveal step=\{index \+ 1\}/);
  assert.match(canvas, /GridSlide[\s\S]*Reveal step=\{index \+ 1\}/);
});

test("primary deck contains 30 outline slides and demo deck contains four", async () => {
  const sectionNames = ["010-what-modern-ai-is","020-the-evolution-of-modern-ai","030-tokens-and-the-economics-of-ai","040-context-windows-context-rot-and-context-engineering","050-training-and-inference","060-from-chatbots-to-agents-and-harnesses","070-how-agents-act-and-use-computers"];
  let count = 0;
  for (const sectionName of sectionNames) {
    const folders = await readdir(new URL(`../decks/010-applied-ethical-ai/section-notes/${sectionName}/slides/`, import.meta.url), { withFileTypes: true });
    for (const folder of folders.filter(entry => entry.isDirectory())) {
      try { await readFile(new URL(`../decks/010-applied-ethical-ai/section-notes/${sectionName}/slides/${folder.name}/Slide.tsx`, import.meta.url), "utf8"); count += 1; } catch {}
    }
  }
  assert.equal(count, 30);
  const demoComponents = [];
  for (const section of ["010-recognising-what-ai-can-do", "020-using-ai-with-judgment"]) {
    const folders = await readdir(new URL(`../decks/020-demo-ai-literacy/section-notes/${section}/slides/`, import.meta.url), { withFileTypes: true });
    demoComponents.push(...folders.filter(entry => entry.isDirectory()));
  }
  assert.equal(demoComponents.length, 4);
  assert.equal((await readdir(new URL("../decks/010-applied-ethical-ai/section-notes/080-using-chatgpt-and-codex-effectively/slides/", import.meta.url))).length, 0);
});
