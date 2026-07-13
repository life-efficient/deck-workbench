"use client";

import { useEffect, useMemo, useState } from "react";
import type { ComponentType } from "react";
import { Check, Download, Maximize2, Palette, X, ChevronLeft, ChevronRight } from "lucide-react";
import PptxGenJS from "pptxgenjs";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { SlidePlayback, SlideRatio, type SlideData } from "./SlideCanvas";
import Intro, { slideData as introData } from "../../intro";
import Outro, { slideData as outroData } from "../../outro";

type SlideModule = { default: ComponentType; slideData: SlideData };
type Slide = { path: string; folder: string; title: string; component: ComponentType; data: SlideData; notes: string; global: number };
type Section = { path: string; order: number; number: number; title: string; notes: string; slides: Slide[]; markdown: string };

const slideModules = import.meta.glob("/section-notes/**/slides/**/Slide.tsx", { eager: true }) as Record<string, SlideModule>;
const rawFiles = import.meta.glob("/section-notes/**/*.md", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;
const canonicalFiles = import.meta.glob("/canonical-ai-teaching-agenda.md", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;
const canonical = Object.values(canonicalFiles)[0] ?? "";

function ordinal(path: string) { return Number(path.match(/\/(\d+)-/)?.[1] ?? 999999); }
function buildTree(): Section[] {
  const canonicalSections = reSections(canonical);
  const sectionPaths = [...new Set(Object.keys(slideModules).map(path => path.split("/").slice(0, 3).join("/")))].sort((a, b) => ordinal(a) - ordinal(b));
  let global = 1;
  return sectionPaths.map((sectionPath, index) => {
    const canonicalSection = canonicalSections[index];
    const slides = Object.entries(slideModules).filter(([path]) => path.startsWith(`${sectionPath}/slides/`)).sort(([a], [b]) => ordinal(a.slice(sectionPath.length + 8)) - ordinal(b.slice(sectionPath.length + 8))).map(([path, module]) => {
      global += 1;
      const folder = path.split("/").at(-2)!;
      const folderPath = path.slice(0, path.lastIndexOf("/"));
      return { path, folder, title: module.slideData.title, component: module.default, data: module.slideData, notes: rawFiles[`${folderPath}/notes.md`] ?? "", global };
    });
    return { path: sectionPath, order: ordinal(sectionPath), number: index + 1, title: canonicalSection?.title ?? `Section ${index + 1}`, notes: rawFiles[`${sectionPath}/notes.md`] ?? "", slides, markdown: canonicalSection?.markdown ?? "" };
  });
}

function reSections(markdown: string) {
  return markdown.split(/(?=^## \d+\. )/m).slice(1).map(block => ({ title: block.match(/^## \d+\. (.+)$/m)?.[1] ?? "Untitled", markdown: block.trim() }));
}

const palettes = ["paper", "ink", "ocean"] as const;
const typographySets = ["modern", "editorial", "technical"] as const;

export function DeckWorkbench() {
  const sections = useMemo(buildTree, []);
  const sectionSlides = sections.flatMap(section => section.slides);
  const introSlide: Slide = { path: "/intro.tsx", folder: "", title: introData.title, component: Intro, data: introData, notes: "", global: 1 };
  const outroSlide: Slide = { path: "/outro.tsx", folder: "", title: outroData.title, component: Outro, data: outroData, notes: "", global: sectionSlides.length + 2 };
  const allSlides = [introSlide, ...sectionSlides, outroSlide];
  const [sectionPath, setSectionPath] = useState(sections[0]?.path ?? "");
  const section = sections.find(item => item.path === sectionPath) ?? sections[0];
  const [slidePath, setSlidePath] = useState(introSlide.path);
  const slide = allSlides.find(item => item.path === slidePath) ?? introSlide;
  const [fullscreen, setFullscreen] = useState(false);
  const [buildStep, setBuildStep] = useState(0);
  const [buildMax, setBuildMax] = useState(0);
  const [enterAtEnd, setEnterAtEnd] = useState(false);
  const [palette, setPalette] = useState<(typeof palettes)[number]>("paper");
  const [typography, setTypography] = useState<(typeof typographySets)[number]>("modern");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const SlideComponent = slide?.component;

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

  useEffect(() => { if (enterAtEnd) setBuildStep(buildMax); }, [buildMax, enterAtEnd]);

  useEffect(() => {
    function keys(event: KeyboardEvent) {
      if (event.key === "Escape") setFullscreen(false);
      if (fullscreen && ["ArrowRight", "PageDown", " "].includes(event.key)) { event.preventDefault(); advance(1); }
      if (fullscreen && ["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); advance(-1); }
    }
    window.addEventListener("keydown", keys); return () => window.removeEventListener("keydown", keys);
  });

  async function exportPowerPoint() {
    const pptx = new PptxGenJS(); pptx.layout = "LAYOUT_WIDE"; pptx.author = "AI Teaching Deck";
    const colors = palette === "ocean" ? { bg: "EAF3F7", ink: "102A37", accent: "167A9B" } : palette === "ink" ? { bg: "16181C", ink: "F5F3EB", accent: "98B7FF" } : { bg: "F5F2EA", ink: "16181B", accent: "B33A2B" };
    const fontFace = typography === "editorial" ? "Georgia" : typography === "technical" ? "Aptos Mono" : "Aptos";
    for (const item of allSlides) {
      const page = pptx.addSlide(); page.background = { color: colors.bg };
      page.addText(item.data.kicker ?? item.data.sectionTitle, { x: .75, y: .55, w: 11.6, h: .3, fontFace, fontSize: 12, bold: true, color: colors.accent, charSpacing: 1.5, margin: 0 });
      page.addText(item.data.title, { x: .75, y: item.data.kind === "section" ? 1.45 : 1.0, w: 11.5, h: item.data.kind === "section" ? 1.3 : .75, fontFace, fontSize: item.data.kind === "section" ? 38 : 28, bold: true, color: colors.ink, margin: 0 });
      if (item.data.bullets?.length) page.addText(item.data.bullets.slice(0, 6).map(text => ({ text, options: { bullet: { indent: 18 }, hanging: 4, breakLine: true } })), { x: 1, y: 2.05, w: 10.8, h: 4.4, fontFace, fontSize: 20, color: colors.ink, margin: 0, paraSpaceAfterPt: 12, valign: "top" });
      page.addText(String(item.global), { x: 11.9, y: 7.05, w: .55, h: .2, fontFace, fontSize: 9, color: colors.ink, transparency: 45, align: "right", margin: 0 });
    }
    await pptx.writeFile({ fileName: "canonical-ai-teaching-deck.pptx" });
  }

  return <main className="workbench" data-deck-palette={palette} data-deck-font={typography}>
    <div className="columns">
      <section className="column canonical-column"><div className="column-head"><span>Canonical agenda</span></div><div className="canonical-scroll">{sections.map(item => <article key={item.path} className={`canonical-section ${item.path === section?.path ? "active" : ""}`} onClick={() => selectSection(item)}><ReactMarkdown remarkPlugins={[remarkGfm]}>{item.markdown}</ReactMarkdown></article>)}</div></section>
      <section className="column notes-column"><div className="column-head"><span>Section {section?.number} · Slide notes</span></div><div className="notes-scroll"><nav className="slide-list"><button className={`slide-row ${introSlide.path === slide?.path ? "active" : ""}`} onClick={() => setSlidePath(introSlide.path)}><span>1</span><strong>{introSlide.title}</strong></button>{section?.slides.map(item => <button key={item.path} className={`slide-row ${item.path === slide?.path ? "active" : ""}`} onClick={() => setSlidePath(item.path)}><span>{item.global}</span><strong>{item.title}</strong></button>)}<button className={`slide-row ${outroSlide.path === slide?.path ? "active" : ""}`} onClick={() => setSlidePath(outroSlide.path)}><span>{outroSlide.global}</span><strong>{outroSlide.title}</strong></button></nav>{slide?.notes && <div className="slide-notes"><ReactMarkdown remarkPlugins={[remarkGfm]}>{slide.notes}</ReactMarkdown></div>}</div></section>
      <section className="column deck-column"><div className="column-head"><span>Slide {slide?.global} of {allSlides.length}</span></div><div className="deck-panel"><div className="stage" onDoubleClick={openPresentation}>{SlideComponent && <SlideRatio><SlideComponent /></SlideRatio>}</div><div className="thumbs">{[introSlide, ...(section?.slides ?? []), outroSlide].map(item => { const Thumb = item.component; return <button key={item.path} className={`thumb ${item.path === slide?.path ? "active" : ""}`} onClick={() => setSlidePath(item.path)} aria-label={`Slide ${item.global}: ${item.title}`}><div className="thumb-frame"><SlideRatio><Thumb /></SlideRatio></div><span>{item.global}</span></button>; })}</div></div></section>
    </div>
    <div className="floating-actions"><button onClick={() => setSettingsOpen(true)} title="Deck style" aria-label="Deck style"><Palette size={17} /></button><button onClick={openPresentation} title="Present" aria-label="Present"><Maximize2 size={17} /></button><button onClick={exportPowerPoint} title="Export PowerPoint" aria-label="Export PowerPoint"><Download size={17} /></button></div>
    {settingsOpen && <div className="modal-backdrop" onClick={() => setSettingsOpen(false)}><div className="style-modal" role="dialog" aria-modal="true" aria-label="Deck style settings" onClick={event => event.stopPropagation()}><div className="modal-head"><h2>Deck style</h2><button onClick={() => setSettingsOpen(false)} aria-label="Close deck style"><X size={18} /></button></div><div className="setting-group"><h3>Color palette</h3><div className="option-grid">{palettes.map(option => <button key={option} className={palette === option ? "selected" : ""} onClick={() => setPalette(option)}><span className={`palette-swatch ${option}`} /><span>{option}</span>{palette === option && <Check size={15} />}</button>)}</div></div><div className="setting-group"><h3>Typography</h3><div className="option-grid typography-options">{typographySets.map(option => <button key={option} className={typography === option ? "selected" : ""} onClick={() => setTypography(option)}><span className={`type-sample ${option}`}>Aa</span><span>{option}</span>{typography === option && <Check size={15} />}</button>)}</div></div></div></div>}
    {fullscreen && SlideComponent && <div className="fullscreen"><SlidePlayback enabled step={buildStep} onMaxStepChange={step => setBuildMax(current => Math.max(current, step))}><SlideRatio><SlideComponent /></SlideRatio></SlidePlayback><div className="fs-controls"><button className="fs-close" onClick={() => setFullscreen(false)} aria-label="Exit presentation"><X /></button><button className="fs-prev" onClick={() => advance(-1)} aria-label="Previous part"><ChevronLeft /></button><button className="fs-next" onClick={() => advance(1)} aria-label="Next part"><ChevronRight /></button></div><div className="fs-carousel-zone" aria-label="Slide navigator"><div className="fs-carousel">{allSlides.map(item => { const Thumb = item.component; return <button key={item.path} className={`fs-thumb ${item.path === slide.path ? "active" : ""}`} onClick={() => selectSlide(item)} aria-label={`Go to slide ${item.global}: ${item.title}`}><div className="fs-thumb-frame"><SlideRatio><Thumb /></SlideRatio></div><span>{item.global}</span></button>; })}</div></div></div>}
  </main>;
}
