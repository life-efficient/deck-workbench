"use client";

import { useEffect, useMemo, useState } from "react";
import type { ComponentType } from "react";
import { Download, Maximize2, Palette, X, ChevronLeft, ChevronRight } from "lucide-react";
import PptxGenJS from "pptxgenjs";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { SlideRatio, type SlideData } from "./SlideCanvas";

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
  let global = 0;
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

const themes = ["paper", "ink", "ocean"] as const;

export function DeckWorkbench() {
  const sections = useMemo(buildTree, []);
  const allSlides = sections.flatMap(section => section.slides);
  const [sectionPath, setSectionPath] = useState(sections[0]?.path ?? "");
  const section = sections.find(item => item.path === sectionPath) ?? sections[0];
  const [slidePath, setSlidePath] = useState(section?.slides[0]?.path ?? "");
  const slide = allSlides.find(item => item.path === slidePath) ?? section?.slides[0];
  const [fullscreen, setFullscreen] = useState(false);
  const [theme, setTheme] = useState<(typeof themes)[number]>("paper");
  const SlideComponent = slide?.component;

  function selectSection(next: Section) { setSectionPath(next.path); setSlidePath(next.slides[0]?.path ?? ""); }
  function move(delta: number) { const index = allSlides.findIndex(item => item.path === slide?.path); const next = allSlides[index + delta]; if (!next) return; setSlidePath(next.path); const parent = sections.find(item => item.slides.some(candidate => candidate.path === next.path)); if (parent) setSectionPath(parent.path); }
  function cycleTheme() { setTheme(themes[(themes.indexOf(theme) + 1) % themes.length]); }

  useEffect(() => {
    function keys(event: KeyboardEvent) {
      if (event.key === "Escape") setFullscreen(false);
      if (fullscreen && ["ArrowRight", "PageDown", " "].includes(event.key)) { event.preventDefault(); move(1); }
      if (fullscreen && ["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); move(-1); }
    }
    window.addEventListener("keydown", keys); return () => window.removeEventListener("keydown", keys);
  });

  async function exportPowerPoint() {
    const pptx = new PptxGenJS(); pptx.layout = "LAYOUT_WIDE"; pptx.author = "AI Teaching Deck";
    const palette = theme === "ocean" ? { bg: "EAF3F7", ink: "102A37", accent: "167A9B" } : theme === "ink" ? { bg: "16181C", ink: "F5F3EB", accent: "98B7FF" } : { bg: "F5F2EA", ink: "16181B", accent: "B33A2B" };
    for (const item of allSlides) {
      const page = pptx.addSlide(); page.background = { color: palette.bg };
      page.addText(item.data.kicker ?? item.data.sectionTitle, { x: .75, y: .55, w: 11.6, h: .3, fontFace: "Aptos", fontSize: 12, bold: true, color: palette.accent, charSpacing: 1.5, margin: 0 });
      page.addText(item.data.title, { x: .75, y: item.data.kind === "section" ? 1.45 : 1.0, w: 11.5, h: item.data.kind === "section" ? 1.3 : .75, fontFace: "Aptos Display", fontSize: item.data.kind === "section" ? 38 : 28, bold: true, color: palette.ink, margin: 0 });
      if (item.data.bullets?.length) page.addText(item.data.bullets.slice(0, 6).map(text => ({ text, options: { bullet: { indent: 18 }, hanging: 4, breakLine: true } })), { x: 1, y: 2.05, w: 10.8, h: 4.4, fontFace: "Aptos", fontSize: 20, color: palette.ink, margin: 0, paraSpaceAfterPt: 12, valign: "top" });
      page.addText(String(item.global), { x: 11.9, y: 7.05, w: .55, h: .2, fontFace: "Aptos", fontSize: 9, color: palette.ink, transparency: 45, align: "right", margin: 0 });
    }
    await pptx.writeFile({ fileName: "canonical-ai-teaching-deck.pptx" });
  }

  return <main className="workbench" data-deck-theme={theme}>
    <div className="columns">
      <section className="column canonical-column"><div className="column-head"><span>Canonical agenda</span></div><div className="canonical-scroll"><div className="canonical-title"><ReactMarkdown remarkPlugins={[remarkGfm]}>{canonical.split(/^## 1\./m)[0]}</ReactMarkdown></div>{sections.map(item => <article key={item.path} className={`canonical-section ${item.path === section?.path ? "active" : ""}`} onClick={() => selectSection(item)}><ReactMarkdown remarkPlugins={[remarkGfm]}>{item.markdown}</ReactMarkdown></article>)}</div></section>
      <section className="column notes-column"><div className="column-head"><span>Section {section?.number} · Slide notes</span></div><div className="notes-scroll"><div className="section-notes"><ReactMarkdown remarkPlugins={[remarkGfm]}>{section?.notes ?? ""}</ReactMarkdown></div><nav className="slide-list">{section?.slides.map(item => <button key={item.path} className={`slide-row ${item.path === slide?.path ? "active" : ""}`} onClick={() => setSlidePath(item.path)}><span>{item.global}</span><strong>{item.title}</strong></button>)}</nav>{slide && <div className="slide-notes"><ReactMarkdown remarkPlugins={[remarkGfm]}>{slide.notes}</ReactMarkdown></div>}</div></section>
      <section className="column deck-column"><div className="column-head"><span>Slide {slide?.global} of {allSlides.length}</span></div><div className="deck-panel"><div className="stage" onDoubleClick={() => setFullscreen(true)}>{SlideComponent && <SlideRatio><SlideComponent /></SlideRatio>}</div><div className="thumbs">{section?.slides.map(item => { const Thumb = item.component; return <button key={item.path} className={`thumb ${item.path === slide?.path ? "active" : ""}`} onClick={() => setSlidePath(item.path)} aria-label={`Slide ${item.global}: ${item.title}`}><div className="thumb-frame"><div className="slide-scale"><Thumb /></div></div><span>{item.global}</span></button>; })}</div></div></section>
    </div>
    <div className="floating-actions"><button onClick={cycleTheme} title={`Theme: ${theme}`} aria-label="Change deck theme"><Palette size={17} /></button><button onClick={() => setFullscreen(true)} title="Present" aria-label="Present"><Maximize2 size={17} /></button><button onClick={exportPowerPoint} title="Export PowerPoint" aria-label="Export PowerPoint"><Download size={17} /></button></div>
    {fullscreen && SlideComponent && <div className="fullscreen"><SlideRatio><SlideComponent /></SlideRatio><div className="fs-controls"><button className="fs-close" onClick={() => setFullscreen(false)} aria-label="Exit presentation"><X /></button><button className="fs-prev" onClick={() => move(-1)} aria-label="Previous slide"><ChevronLeft /></button><button className="fs-next" onClick={() => move(1)} aria-label="Next slide"><ChevronRight /></button></div></div>}
  </main>;
}
