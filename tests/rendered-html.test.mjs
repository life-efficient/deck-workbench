import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request("http://localhost/", { headers: { accept: "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

test("server renders the three deck columns and shadcn presentation/session selectors", async () => {
  const response = await render(); assert.equal(response.status, 200); const html = await response.text();
  assert.match(html, /Outline/); assert.match(html, /Notes/); assert.match(html, /Slides/); assert.match(html, /Select presentation/); assert.match(html, /Select session/); assert.match(html, /Export PowerPoint/);
  assert.match(html, /Applied Ethical AI/); assert.match(html, /Entire presentation/);
  assert.match(html, /role="combobox"/); assert.match(html, /shadcn-select-trigger/);
  assert.match(html, /Slides ·/);
  assert.doesNotMatch(html, /changes refresh automatically|coverage points/);
});

test("decks use hierarchical sparse ordering and React slides", async () => {
  const decks = (await readdir(new URL("../decks/", import.meta.url), { withFileTypes: true })).filter(entry => entry.isDirectory());
  assert.equal(decks.some(entry => entry.name === "020-demo-ai-literacy"), true);
  const sections = (await readdir(new URL("../decks/020-demo-ai-literacy/section-notes/", import.meta.url), { withFileTypes: true })).filter(entry => entry.isDirectory() && /^\d{3}-/.test(entry.name));
  assert.deepEqual(sections.map(entry => entry.name), ["010-recognising-what-ai-can-do", "020-using-ai-with-judgment"]);
  const slides = await readdir(new URL("../decks/020-demo-ai-literacy/section-notes/010-recognising-what-ai-can-do/slides/", import.meta.url));
  assert.deepEqual(slides, ["010-inputs-become-outputs", "020-the-role-matters"]);
  const component = await readFile(new URL("../decks/020-demo-ai-literacy/section-notes/010-recognising-what-ai-can-do/slides/010-inputs-become-outputs/Slide.tsx", import.meta.url), "utf8");
  assert.match(component, /ProcessSlide/);
});

test("deck-specific framing slides surround each outline", async () => {
  const [intro, outro, component] = await Promise.all([
    readFile(new URL("../decks/020-demo-ai-literacy/intro.tsx", import.meta.url), "utf8"),
    readFile(new URL("../decks/020-demo-ai-literacy/outro.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/DeckWorkbench.tsx", import.meta.url), "utf8"),
  ]);
  assert.match(intro, /Practical AI Literacy/); assert.match(outro, /Questions/);
  assert.match(component, /activeDeck\.preOutline/); assert.match(component, /activeDeck\.preOutro/); assert.match(component, /activeDeck\.intro/); assert.match(component, /activeDeck\.outro/);
  await assert.rejects(readdir(new URL("../decks/020-demo-ai-literacy/extras/", import.meta.url)));
});

test("canonical content can publish multiple deck variants with independent framing and themes", async () => {
  const [component, css, readme] = await Promise.all([
    readFile(new URL("../app/components/DeckWorkbench.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../README.md", import.meta.url), "utf8"),
  ]);
  assert.match(component, /variantFiles/);
  assert.match(component, /variantsFor/);
  assert.match(component, /variant\.frameRoot/);
  assert.match(component, /variant ids must be unique/);
  assert.match(component, /unsafe frameRoot/);
  assert.match(component, /sections,\s*intro:/);
  assert.match(component, /setPalette\(next\.theme\.palette\)/);
  assert.match(component, /setTypography\(next\.theme\.typography\)/);
  assert.match(component, /data-deck-variant/);
  assert.match(css, /data-deck-palette="anti-hype"/);
  assert.match(css, /data-deck-variant="anti-hype-ai-crash-course"/);
  assert.match(css, /content:"Anti-Hype AI"/);
  assert.match(css, /palette-swatch\.anti-hype/);
  assert.match(readme, /Canonical deck variants/);
});

test("file-backed sessions select outline ranges and control optional framing", async () => {
  const [sessions, component, css] = await Promise.all([
    readFile(new URL("../decks/020-demo-ai-literacy/sessions.json", import.meta.url), "utf8").then(JSON.parse),
    readFile(new URL("../app/components/DeckWorkbench.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);
  assert.equal(sessions.length, 2);
  assert.deepEqual([sessions[0].sectionStart, sessions[0].sectionEnd], [1, 1]);
  assert.deepEqual([sessions[1].sectionStart, sessions[1].sectionEnd], [2, 2]);
  assert.equal(sessions.every(session => !session.includePreOutline && !session.includePreOutro), true);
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

test("the bundled demonstration deck contains four slides", async () => {
  const demoComponents = [];
  for (const section of ["010-recognising-what-ai-can-do", "020-using-ai-with-judgment"]) {
    const folders = await readdir(new URL(`../decks/020-demo-ai-literacy/section-notes/${section}/slides/`, import.meta.url), { withFileTypes: true });
    demoComponents.push(...folders.filter(entry => entry.isDirectory()));
  }
  assert.equal(demoComponents.length, 4);
});

test("development uses a deterministic high-numbered default port", async () => {
  const [packageJson, script] = await Promise.all([
    readFile(new URL("../package.json", import.meta.url), "utf8").then(JSON.parse),
    readFile(new URL("../scripts/dev.mjs", import.meta.url), "utf8"),
  ]);
  assert.equal(packageJson.scripts.dev, "node scripts/dev.mjs");
  assert.match(script, /DEFAULT_PORT = 43173/);
  assert.match(script, /--port/);
  assert.match(script, /process\.env\.PORT/);
});
