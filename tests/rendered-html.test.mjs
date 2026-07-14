import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request("http://localhost/", { headers: { accept: "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

test("server renders the three deck columns and custom presentation/session selectors", async () => {
  const response = await render(); assert.equal(response.status, 200); const html = await response.text();
  assert.match(html, /Outline/); assert.match(html, /Notes/); assert.match(html, /Slides/); assert.match(html, /Select presentation/); assert.match(html, /Select session/); assert.match(html, /Export PowerPoint/);
  assert.match(html, /What&#x27;s important in AI/); assert.match(html, /Practical AI Literacy/);
  assert.doesNotMatch(html, /<select/);
  assert.match(html, /Slides ·/);
  assert.doesNotMatch(html, /changes refresh automatically|coverage points/);
});

test("multiple decks use hierarchical sparse ordering and React slides", async () => {
  const decks = (await readdir(new URL("../decks/", import.meta.url), { withFileTypes: true })).filter(entry => entry.isDirectory());
  assert.deepEqual(decks.map(entry => entry.name), ["010-applied-ethical-ai", "020-demo-ai-literacy"]);
  const sections = (await readdir(new URL("../decks/010-applied-ethical-ai/section-notes/", import.meta.url), { withFileTypes: true })).filter(entry => entry.isDirectory() && /^\d{3}-/.test(entry.name));
  assert.equal(sections.length, 16); assert.equal(sections[0].name, "010-understanding-ai-in-2026");
  const slides = await readdir(new URL("../decks/010-applied-ethical-ai/section-notes/010-understanding-ai-in-2026/slides/", import.meta.url));
  assert.deepEqual(slides.slice(0, 5), ["010-stack-artificial-intelligence", "020-what-is-artificial-intelligence", "030-stack-models", "040-what-is-a-model-examples", "050-what-is-a-model-definition"]);
  const component = await readFile(new URL("../decks/010-applied-ethical-ai/section-notes/010-understanding-ai-in-2026/slides/040-what-is-a-model-examples/Slide.tsx", import.meta.url), "utf8");
  assert.match(component, /ModelExamplesSlide/);
});

test("deck-specific optional framing slides surround the primary outline", async () => {
  const [intro, outro, component] = await Promise.all([
    readFile(new URL("../decks/010-applied-ethical-ai/intro.tsx", import.meta.url), "utf8"),
    readFile(new URL("../decks/010-applied-ethical-ai/outro.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/DeckWorkbench.tsx", import.meta.url), "utf8"),
  ]);
  assert.match(intro, /Applied Ethical AI/); assert.match(outro, /Questions and discussion/);
  assert.match(component, /activeDeck\.preOutline/); assert.match(component, /activeDeck\.preOutro/); assert.match(component, /activeDeck\.intro/); assert.match(component, /activeDeck\.outro/);
  assert.equal((await readdir(new URL("../decks/010-applied-ethical-ai/extras/pre-outline/", import.meta.url))).length, 4);
  assert.equal((await readdir(new URL("../decks/010-applied-ethical-ai/extras/pre-outro/", import.meta.url))).length, 1);
  await assert.rejects(readdir(new URL("../decks/020-demo-ai-literacy/extras/", import.meta.url)));
});

test("file-backed sessions select outline ranges and control optional framing", async () => {
  const [sessions, component, css] = await Promise.all([
    readFile(new URL("../decks/010-applied-ethical-ai/sessions.json", import.meta.url), "utf8").then(JSON.parse),
    readFile(new URL("../app/components/DeckWorkbench.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);
  assert.equal(sessions.length, 6);
  assert.deepEqual([sessions[0].sectionStart, sessions[0].sectionEnd], [1, 2]);
  assert.deepEqual([sessions[3].sectionStart, sessions[3].sectionEnd], [9, 11]);
  assert.deepEqual([sessions[5].sectionStart, sessions[5].sectionEnd], [14, 16]);
  assert.equal(sessions.every(session => session.includePreOutro), true);
  assert.match(component, /visibleSections = activeSession/);
  assert.match(component, /sessionSlug/);
  assert.match(component, /includePreOutro/);
  assert.match(css, /\.notes-current/);
  assert.match(css, /\.slide-list-scroll/);
});

test("fixed-ratio React slides, themes, and fullscreen controls are present", async () => {
  const [component, css] = await Promise.all([readFile(new URL("../app/components/DeckWorkbench.tsx", import.meta.url), "utf8"), readFile(new URL("../app/globals.css", import.meta.url), "utf8")]);
  assert.match(component, /event\.key === "Escape"/); assert.match(component, /ArrowRight/); assert.match(component, /react-markdown/); assert.match(component, /Deck style settings/);
  assert.match(component, /buildStep < buildMax/); assert.match(component, /SlidePlayback enabled/); assert.match(component, /advance\(-1\)/);
  assert.match(component, /toPng/); assert.match(component, /data-export-slide/); assert.match(component, /enabled=\{false\}/); assert.match(component, /page\.addImage/);
  assert.match(component, /CompleteSlidePreview/); assert.match(component, /enabled=\{false\}/); assert.match(component, /Number\.POSITIVE_INFINITY/);
  assert.match(component, /complete-slide-preview-canvas/);
  assert.match(component, /fs-carousel-zone/); assert.match(component, /Go to slide/);
  assert.match(css, /width:1600px/); assert.match(css, /height:900px/); assert.match(css, /transform-origin:top left/); assert.match(css, /container-type:size/); assert.match(css, /\.text-h1/); assert.match(css, /\.text-eyebrow/); assert.match(css, /\.text-b2/); assert.match(css, /data-deck-palette="bio"/); assert.match(css, /data-deck-palette="ocean"/); assert.match(css, /data-deck-font="editorial"/);
  assert.match(css, /\.deck-panel \{[^}]*flex:1 1 auto/);
  assert.match(css, /\.reveal-fragment\.is-hidden/);
  assert.match(css, /\.fs-carousel-zone:hover \.fs-carousel/);
  assert.match(css, /\.complete-slide-preview-canvas \{[^}]*width:1600px[^}]*height:900px[^}]*transform:scale\(\.09375\)/);
  assert.match(css, /\.fs-thumb-frame \{[^}]*position:relative/);
});

test("shared layouts use numbered progressive reveal fragments", async () => {
  const [canvas, css] = await Promise.all([readFile(new URL("../app/components/SlideCanvas.tsx", import.meta.url), "utf8"), readFile(new URL("../app/globals.css", import.meta.url), "utf8")]);
  assert.match(canvas, /export function Reveal/); assert.match(canvas, /PlaybackContext/);
  assert.match(canvas, /ProcessSlide[\s\S]*Reveal step=\{index \+ 1\}/);
  assert.match(canvas, /GridSlide[\s\S]*Reveal step=\{index \+ 1\}/);
  assert.match(canvas, /MODERN_AI_STACK/); assert.match(canvas, /allLayers\.map/); assert.match(canvas, /is-future/);
  assert.match(css, /\.stack-layers>div\.is-future/); assert.match(canvas, /stack-arrow-head/); assert.match(css, /\.stack-arrow-shaft/);
});

test("primary deck contains curated early slides plus later-session coverage and demo contains four", async () => {
  const sectionNames = ["010-understanding-ai-in-2026","020-the-evolution-of-modern-ai","030-tokens-and-the-economics-of-ai","040-context-windows-context-rot-and-context-engineering","050-training-and-inference","060-from-chatbots-to-agents-and-harnesses","070-how-agents-act-and-use-computers"];
  let count = 0;
  for (const sectionName of sectionNames) {
    const folders = await readdir(new URL(`../decks/010-applied-ethical-ai/section-notes/${sectionName}/slides/`, import.meta.url), { withFileTypes: true });
    for (const folder of folders.filter(entry => entry.isDirectory())) {
      try { await readFile(new URL(`../decks/010-applied-ethical-ai/section-notes/${sectionName}/slides/${folder.name}/Slide.tsx`, import.meta.url), "utf8"); count += 1; } catch {}
    }
  }
  assert.equal(count, 46);
  const demoComponents = [];
  for (const section of ["010-recognising-what-ai-can-do", "020-using-ai-with-judgment"]) {
    const folders = await readdir(new URL(`../decks/020-demo-ai-literacy/section-notes/${section}/slides/`, import.meta.url), { withFileTypes: true });
    demoComponents.push(...folders.filter(entry => entry.isDirectory()));
  }
  assert.equal(demoComponents.length, 4);
  const laterSlides = await readdir(new URL("../decks/010-applied-ethical-ai/section-notes/080-using-chatgpt-and-codex-effectively/slides/", import.meta.url));
  assert.deepEqual(laterSlides, ["010-chatgpt-and-codex"]);
  const sessionFourSlides = await readdir(new URL("../decks/010-applied-ethical-ai/section-notes/090-skills-and-repeatable-workflows/slides/", import.meta.url));
  assert.deepEqual(sessionFourSlides, ["010-what-is-a-skill"]);
});
