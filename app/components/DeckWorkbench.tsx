"use client";

import { useEffect, useMemo, useState } from "react";
import type { ComponentType } from "react";
import { Check, Download, Maximize2, Palette, X, ChevronLeft, ChevronRight } from "lucide-react";
import { toPng } from "html-to-image";
import PptxGenJS from "pptxgenjs";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { SlidePlayback, SlideRatio, type SlideData } from "./SlideCanvas";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

type SlideModule = { default: ComponentType; slideData: SlideData };
type Slide = { path: string; folder: string; title: string; component: ComponentType; data: SlideData; notes: string; global: number };
type Section = { path: string; order: number; number: number; title: string; notes: string; slides: Slide[]; markdown: string };
type SessionConfig = { id: string; title: string; sectionStart: number; sectionEnd: number; includePreOutline?: boolean; includePreOutro?: boolean };
type Palette = "paper" | "bio" | "ink" | "ocean" | "anti-hype";
type Typography = "modern" | "editorial" | "technical";
type DeckTheme = { palette: Palette; typography: Typography };
type DeckVariant = { id: string; title: string; frameRoot?: string; theme?: Partial<DeckTheme> };
type VariantFile = { variants: DeckVariant[] };
type Deck = { path: string; root: string; order: number; title: string; outline: string; sections: Section[]; intro: Slide; outro: Slide; preOutline: Slide[]; preOutro: Slide[]; sessions: SessionConfig[]; theme: DeckTheme };
const palettes: Palette[] = ["paper", "bio", "ink", "ocean", "anti-hype"];
const typographySets: Typography[] = ["modern", "editorial", "technical"];

const deckSlideModules = import.meta.glob("/decks/*/section-notes/**/slides/**/Slide.tsx", { eager: true }) as Record<string, SlideModule>;
const deckRawFiles = import.meta.glob("/decks/*/section-notes/**/*.md", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;
const outlineFiles = import.meta.glob("/decks/*/outline.md", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;
const deckFrameModules = {
  ...import.meta.glob("/decks/*/{intro,outro}.tsx", { eager: true }),
  ...import.meta.glob("/decks/*/variants/*/{intro,outro}.tsx", { eager: true }),
} as Record<string, SlideModule>;
const deckFrameNotes = {
  ...import.meta.glob("/decks/*/{intro,outro}.md", { eager: true, query: "?raw", import: "default" }),
  ...import.meta.glob("/decks/*/variants/*/{intro,outro}.md", { eager: true, query: "?raw", import: "default" }),
} as Record<string, string>;
const extraSlideModules = {
  ...import.meta.glob("/decks/*/extras/**/Slide.tsx", { eager: true }),
  ...import.meta.glob("/decks/*/variants/*/extras/**/Slide.tsx", { eager: true }),
} as Record<string, SlideModule>;
const extraRawFiles = {
  ...import.meta.glob("/decks/*/extras/**/*.md", { eager: true, query: "?raw", import: "default" }),
  ...import.meta.glob("/decks/*/variants/*/extras/**/*.md", { eager: true, query: "?raw", import: "default" }),
} as Record<string, string>;
const sessionFiles = import.meta.glob("/decks/*/sessions.json", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;
const variantFiles = import.meta.glob("/decks/*/variants.json", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;

function ordinal(path: string) { return Number(path.split("/").filter(Boolean).at(-1)?.match(/^(\d+)-/)?.[1] ?? 999999); }
function slideFrom(path: string, module: SlideModule, notes: Record<string, string>): Slide {
  const folderPath = path.slice(0, path.lastIndexOf("/"));
  return { path, folder: path.split("/").at(-2)!, title: module.slideData.title, component: module.default, data: module.slideData, notes: notes[`${folderPath}/notes.md`] ?? "", global: 0 };
}
function frameSlide(path: string, module: SlideModule): Slide {
  return { path, folder: path.split("/").at(-1)!, title: module.slideData.title, component: module.default, data: module.slideData, notes: deckFrameNotes[path.replace(/\.tsx$/, ".md")] ?? "", global: 0 };
}
function extraSlides(deckRoot: string, group: "pre-outline" | "pre-outro") {
  const prefix = `${deckRoot}/extras/${group}/`;
  return Object.entries(extraSlideModules).filter(([path]) => path.startsWith(prefix)).sort(([a], [b]) => ordinal(a.split("/Slide.tsx")[0]) - ordinal(b.split("/Slide.tsx")[0])).map(([path, module]) => slideFrom(path, module, extraRawFiles));
}
function frameRoot(deckRoot: string, configuredRoot = ".") {
  const relativeRoot = configuredRoot.replace(/^\.\/?/, "").replace(/^\/+|\/+$/g, "");
  return relativeRoot ? `${deckRoot}/${relativeRoot}` : deckRoot;
}
function variantsFor(deckRoot: string, outline: string): DeckVariant[] {
  const raw = variantFiles[`${deckRoot}/variants.json`];
  if (raw) {
    const variants = (JSON.parse(raw) as VariantFile).variants;
    if (!Array.isArray(variants) || variants.length === 0) throw new Error(`${deckRoot}/variants.json must contain at least one variant.`);
    const ids = new Set<string>();
    for (const variant of variants) {
      if (!variant.id?.match(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)) throw new Error(`Deck variant ids must use lowercase kebab-case: ${variant.id ?? "missing id"}.`);
      if (ids.has(variant.id)) throw new Error(`Deck variant ids must be unique: ${variant.id}.`);
      if (!variant.title?.trim()) throw new Error(`Deck variant ${variant.id} must have a title.`);
      if (variant.frameRoot?.split("/").includes("..") || variant.frameRoot?.startsWith("/")) throw new Error(`Deck variant ${variant.id} has an unsafe frameRoot.`);
      if (variant.theme?.palette && !palettes.includes(variant.theme.palette)) throw new Error(`Deck variant ${variant.id} uses an unknown palette.`);
      if (variant.theme?.typography && !typographySets.includes(variant.theme.typography)) throw new Error(`Deck variant ${variant.id} uses an unknown typography set.`);
      ids.add(variant.id);
    }
    return variants;
  }
  return [{ id: "default", title: outline.match(/^#\s+(.+)$/m)?.[1] ?? deckRoot.split("/").at(-1)!.replace(/^\d+-/, "").replaceAll("-", " ") }];
}
function buildDecks(): Deck[] {
  return Object.entries(outlineFiles).flatMap(([outlinePath, outline]) => {
    const deckRoot = outlinePath.slice(0, -"/outline.md".length);
    const canonicalSections = reSections(outline);
    const sectionPaths = Object.keys(deckRawFiles).filter(path => path.startsWith(`${deckRoot}/section-notes/`) && path.endsWith("/notes.md") && !path.includes("/slides/")).map(path => path.slice(0, -"/notes.md".length)).sort((a, b) => ordinal(a) - ordinal(b));
    const sections = sectionPaths.map((sectionPath, index) => {
      const canonicalSection = canonicalSections[index];
      const slides = Object.entries(deckSlideModules).filter(([path]) => path.startsWith(`${sectionPath}/slides/`)).sort(([a], [b]) => ordinal(a.split("/Slide.tsx")[0]) - ordinal(b.split("/Slide.tsx")[0])).map(([path, module]) => slideFrom(path, module, deckRawFiles));
      return { path: sectionPath, order: ordinal(sectionPath), number: index + 1, title: canonicalSection?.title ?? `Section ${index + 1}`, notes: deckRawFiles[`${sectionPath}/notes.md`] ?? "", slides, markdown: canonicalSection?.markdown ?? "" };
    });
    const sessions = sessionFiles[`${deckRoot}/sessions.json`] ? JSON.parse(sessionFiles[`${deckRoot}/sessions.json`]) as SessionConfig[] : [];
    return variantsFor(deckRoot, outline).map((variant, variantIndex) => {
      const variantRoot = frameRoot(deckRoot, variant.frameRoot);
      const introPath = `${variantRoot}/intro.tsx`; const outroPath = `${variantRoot}/outro.tsx`;
      const introModule = deckFrameModules[introPath]; const outroModule = deckFrameModules[outroPath];
      if (!introModule || !outroModule) throw new Error(`Deck variant ${variant.id} must provide intro.tsx and outro.tsx in ${variantRoot}.`);
      return {
        path: `${deckRoot}#${variant.id}`,
        root: deckRoot,
        order: ordinal(deckRoot) * 100 + variantIndex,
        title: variant.title,
        outline,
        sections,
        intro: frameSlide(introPath, introModule),
        outro: frameSlide(outroPath, outroModule),
        preOutline: extraSlides(variantRoot, "pre-outline"),
        preOutro: extraSlides(variantRoot, "pre-outro"),
        sessions,
        theme: { palette: variant.theme?.palette ?? "paper", typography: variant.theme?.typography ?? "modern" },
      };
    });
  }).sort((a, b) => a.order - b.order);
}

function reSections(markdown: string) {
  return markdown.split(/(?=^## \d+\. )/m).slice(1).map(block => ({ title: block.match(/^## \d+\. (.+)$/m)?.[1] ?? "Untitled", markdown: block.trim() }));
}

const ignoreBuildStep = () => {};

function CompleteSlidePreview({ component: Component }: { component: ComponentType }) {
  return <SlidePlayback enabled={false} step={Number.POSITIVE_INFINITY} onMaxStepChange={ignoreBuildStep}><div className="complete-slide-preview"><div className="complete-slide-preview-canvas"><Component /></div></div></SlidePlayback>;
}

function Picker({ label, value, options, onChange }: { label: string; value: string; options: { value: string; label: string }[]; onChange: (value: string) => void }) {
  const selected = options.find(option => option.value === value) ?? options[0];
  return <Select value={value} onValueChange={onChange}><SelectTrigger aria-label={label}><SelectValue>{selected?.label}</SelectValue></SelectTrigger><SelectContent>{options.map(option => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}</SelectContent></Select>;
}

export function DeckWorkbench() {
  const decks = useMemo(buildDecks, []);
  const [deckPath, setDeckPath] = useState(decks[0]?.path ?? "");
  const activeDeck = decks.find(item => item.path === deckPath) ?? decks[0];
  const [sessionId, setSessionId] = useState("all");
  const activeSession = activeDeck?.sessions.find(item => item.id === sessionId);
  const sections = activeDeck?.sections ?? [];
  const visibleSections = activeSession ? sections.filter(item => item.number >= activeSession.sectionStart && item.number <= activeSession.sectionEnd) : sections;
  const sectionSlides = visibleSections.flatMap(section => section.slides);
  const includePreOutline = !activeSession || activeSession.includePreOutline;
  const includePreOutro = !activeSession || activeSession.includePreOutro;
  const allSlides = [activeDeck.intro, ...(includePreOutline ? activeDeck.preOutline : []), ...sectionSlides, ...(includePreOutro ? activeDeck.preOutro : []), activeDeck.outro].map((item, index) => ({ ...item, global: index + 1 }));
  const slideGroups = [
    { key: "introduction", label: "Introduction", slides: allSlides.filter(item => item.path === activeDeck.intro.path || activeDeck.preOutline.some(extra => extra.path === item.path)) },
    ...visibleSections.map(item => ({ key: item.path, label: `${item.number} · ${item.title}`, slides: allSlides.filter(slideItem => item.slides.some(sectionSlide => sectionSlide.path === slideItem.path)) })),
    { key: "closing", label: "Closing", slides: allSlides.filter(item => item.path === activeDeck.outro.path || activeDeck.preOutro.some(extra => extra.path === item.path)) },
  ].filter(group => group.slides.length > 0);
  const introSlide = allSlides[0];
  const [sectionPath, setSectionPath] = useState(sections[0]?.path ?? "");
  const section = sections.find(item => item.path === sectionPath) ?? sections[0];
  const [slidePath, setSlidePath] = useState(introSlide?.path ?? "");
  const slide = allSlides.find(item => item.path === slidePath) ?? introSlide;
  const [fullscreen, setFullscreen] = useState(false);
  const [buildStep, setBuildStep] = useState(0);
  const [buildMax, setBuildMax] = useState(0);
  const [enterAtEnd, setEnterAtEnd] = useState(false);
  const [palette, setPalette] = useState<Palette>(activeDeck?.theme.palette ?? "paper");
  const [typography, setTypography] = useState<Typography>(activeDeck?.theme.typography ?? "modern");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const SlideComponent = slide?.component;
  const playbackStep = enterAtEnd ? buildMax : buildStep;

  function selectDeck(nextPath: string) { const next = decks.find(item => item.path === nextPath) ?? decks[0]; setDeckPath(next.path); setSessionId("all"); setSectionPath(next.sections[0]?.path ?? ""); setSlidePath(next.intro.path); setPalette(next.theme.palette); setTypography(next.theme.typography); resetBuild(); }
  function selectSession(nextId: string) { const next = activeDeck.sessions.find(item => item.id === nextId); const firstSection = next ? sections.find(item => item.number >= next.sectionStart && item.number <= next.sectionEnd) : sections[0]; setSessionId(nextId); setSectionPath(firstSection?.path ?? ""); setSlidePath(activeDeck.intro.path); resetBuild(); }
  function resetBuild(fromEnd = false) { setBuildStep(0); setBuildMax(0); setEnterAtEnd(fromEnd); }
  function selectSection(next: Section) { setSectionPath(next.path); setSlidePath(next.slides[0]?.path ?? ""); resetBuild(); }
  function selectSlide(next: Slide) { setSlidePath(next.path); resetBuild(); const parent = sections.find(item => item.slides.some(candidate => candidate.path === next.path)); if (parent) setSectionPath(parent.path); }
  function move(delta: number) { const index = allSlides.findIndex(item => item.path === slide?.path); const next = allSlides[index + delta]; if (!next) return; setSlidePath(next.path); resetBuild(delta < 0); const parent = sections.find(item => item.slides.some(candidate => candidate.path === next.path)); if (parent) setSectionPath(parent.path); }
  function advance(direction: 1 | -1) {
    if (direction > 0 && buildStep < buildMax) { setBuildStep(step => step + 1); setEnterAtEnd(false); return; }
    if (direction < 0 && buildStep > 0) { setBuildStep(step => step - 1); setEnterAtEnd(false); return; }
    move(direction);
  }
  function openPresentation() { resetBuild(); setFullscreen(true); }

  useEffect(() => {
    function keys(event: KeyboardEvent) {
      if (event.key === "Escape") setFullscreen(false);
      if (fullscreen && ["ArrowRight", "PageDown", " "].includes(event.key)) { event.preventDefault(); advance(1); }
      if (fullscreen && ["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); advance(-1); }
    }
    window.addEventListener("keydown", keys); return () => window.removeEventListener("keydown", keys);
  });

  async function exportPowerPoint() {
    if (exporting) return;
    setExporting(true);
    try {
      await document.fonts.ready;
      const canvases = Array.from(document.querySelectorAll<HTMLElement>("[data-export-slide]"));
      if (canvases.length !== allSlides.length) throw new Error("The rendered export deck is incomplete.");
      const pptx = new PptxGenJS();
      pptx.layout = "LAYOUT_WIDE";
      pptx.author = activeDeck?.title ?? "Teaching Deck";
      pptx.subject = activeDeck?.title ?? "Teaching Deck";
      for (const canvas of canvases) {
        const images = Array.from(canvas.querySelectorAll("img"));
        await Promise.all(images.map(image => image.complete ? Promise.resolve() : new Promise<void>((resolve, reject) => {
          image.addEventListener("load", () => resolve(), { once:true });
          image.addEventListener("error", () => reject(new Error(`Unable to load ${image.src}`)), { once:true });
        })));
        const data = await toPng(canvas, { width:1600, height:900, canvasWidth:1600, canvasHeight:900, pixelRatio:1, cacheBust:true });
        const page = pptx.addSlide();
        page.addImage({ data, x:0, y:0, w:13.333333, h:7.5 });
      }
      const sessionSlug = activeSession ? `-${activeSession.id}` : "";
      const fileName = `${activeDeck?.path.split("#").at(-1) ?? "teaching-deck"}${sessionSlug}.pptx`;
      await pptx.writeFile({ fileName });
    } catch (error) {
      console.error(error);
      window.alert("The PowerPoint export could not be completed. Please try again.");
    } finally {
      setExporting(false);
    }
  }

  return <main className="workbench" data-deck-palette={palette} data-deck-font={typography} data-deck-variant={activeDeck?.path.split("#").at(-1)}>
    <div className="columns">
      <section className="column canonical-column"><div className="column-head deck-picker"><span>Outline</span><div className="picker-stack"><Picker label="Select presentation" value={activeDeck?.path} onChange={selectDeck} options={decks.map(item => ({ value:item.path, label:item.title }))} /><Picker label="Select session" value={sessionId} onChange={selectSession} options={[{ value:"all", label:"Entire presentation" }, ...activeDeck.sessions.map(item => ({ value:item.id, label:item.title }))]} /></div></div><div className="canonical-scroll">{visibleSections.map(item => <article key={item.path} className={`canonical-section ${item.path === section?.path ? "active" : ""}`} onClick={() => selectSection(item)}><ReactMarkdown remarkPlugins={[remarkGfm]}>{item.markdown}</ReactMarkdown></article>)}</div></section>
      <section className="column notes-column"><div className="column-head"><span>Notes</span></div><nav className="slide-list slide-list-scroll">{slideGroups.map(group => <section className="slide-section-group" key={group.key}><h2 className="slide-section-label">{group.label}</h2>{group.slides.map(item => <button key={item.path} className={`slide-row ${item.path === slide?.path ? "active" : ""}`} onClick={() => selectSlide(item)}><span>{item.global}</span><strong>{item.title}</strong></button>)}</section>)}</nav></section>
      <section className="column deck-column"><div className="column-head"><span>Slides · {slide?.global} of {allSlides.length}</span></div><div className="deck-panel"><div className="stage" onDoubleClick={openPresentation}>{SlideComponent && <SlideRatio><SlideComponent /></SlideRatio>}</div><div className="thumbs">{allSlides.map(item => <button key={item.path} className={`thumb ${item.path === slide?.path ? "active" : ""}`} onClick={() => selectSlide(item)} aria-label={`Slide ${item.global}: ${item.title}`}><div className="thumb-frame"><CompleteSlidePreview component={item.component} /></div><span>{item.global}</span></button>)}</div><div className="notes-current deck-slide-notes">{slide?.notes ? <div className="slide-notes"><ReactMarkdown remarkPlugins={[remarkGfm]}>{slide.notes}</ReactMarkdown></div> : <p className="notes-empty">No notes for this slide.</p>}</div></div></section>
    </div>
    <div className="floating-actions"><button onClick={() => setSettingsOpen(true)} title="Deck style" aria-label="Deck style"><Palette size={17} /></button><button onClick={openPresentation} title="Present" aria-label="Present"><Maximize2 size={17} /></button><button onClick={exportPowerPoint} disabled={exporting} title={exporting ? "Exporting PowerPoint" : "Export PowerPoint"} aria-label={exporting ? "Exporting PowerPoint" : "Export PowerPoint"}><Download size={17} /></button></div>
    {settingsOpen && <div className="modal-backdrop" onClick={() => setSettingsOpen(false)}><div className="style-modal" role="dialog" aria-modal="true" aria-label="Deck style settings" onClick={event => event.stopPropagation()}><div className="modal-head"><h2>Deck style</h2><button onClick={() => setSettingsOpen(false)} aria-label="Close deck style"><X size={18} /></button></div><div className="setting-group"><h3>Color palette</h3><div className="option-grid">{palettes.map(option => <button key={option} className={palette === option ? "selected" : ""} onClick={() => setPalette(option)}><span className={`palette-swatch ${option}`} /><span>{option}</span>{palette === option && <Check size={15} />}</button>)}</div></div><div className="setting-group"><h3>Typography</h3><div className="option-grid typography-options">{typographySets.map(option => <button key={option} className={typography === option ? "selected" : ""} onClick={() => setTypography(option)}><span className={`type-sample ${option}`}>Aa</span><span>{option}</span>{typography === option && <Check size={15} />}</button>)}</div></div></div></div>}
    <div className="export-slides" aria-hidden="true">{allSlides.map(item => { const Component = item.component; return <div className="export-slide" data-export-slide={item.global} key={item.path}><SlidePlayback enabled={false} step={Number.POSITIVE_INFINITY} onMaxStepChange={ignoreBuildStep}><Component /></SlidePlayback></div>; })}</div>
    {fullscreen && SlideComponent && <div className="fullscreen"><SlidePlayback enabled step={playbackStep} onMaxStepChange={step => setBuildMax(current => Math.max(current, step))}><SlideRatio><SlideComponent /></SlideRatio></SlidePlayback><div className="fs-controls"><button className="fs-close" onClick={() => setFullscreen(false)} aria-label="Exit presentation"><X /></button><button className="fs-prev" onClick={() => advance(-1)} aria-label="Previous part"><ChevronLeft /></button><button className="fs-next" onClick={() => advance(1)} aria-label="Next part"><ChevronRight /></button></div><div className="fs-carousel-zone" aria-label="Slide navigator"><div className="fs-carousel">{allSlides.map(item => <button key={item.path} className={`fs-thumb ${item.path === slide.path ? "active" : ""}`} onClick={() => selectSlide(item)} aria-label={`Go to slide ${item.global}: ${item.title}`}><div className="fs-thumb-frame"><CompleteSlidePreview component={item.component} /></div><span>{item.global}</span></button>)}</div></div></div>}
  </main>;
}
