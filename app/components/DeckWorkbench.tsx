"use client";

import { useEffect, useMemo, useState } from "react";
import PptxGenJS from "pptxgenjs";
import type { ComponentType } from "react";
import { SlideRatio, type SlideData } from "./SlideCanvas";

type SlideModule = { default: ComponentType; slideData: SlideData };
type Slide = { path: string; folder: string; title: string; component: ComponentType; data: SlideData; notes: Record<string, string>; global: number };
type Section = { path: string; index: number; title: string; source: string; slides: Slide[] };

const slideModules = import.meta.glob("/deck/**/Slide.tsx", { eager: true }) as Record<string, SlideModule>;
const rawFiles = import.meta.glob("/deck/**/*.{md,txt,json}", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;

function prefix(value: string) { return Number(value.match(/\/(\d+)-/)?.[1] ?? 9999); }
function human(value: string) { return value.replace(/^\d+-/, "").replaceAll("-", " ").replace(/\b\w/g, letter => letter.toUpperCase()); }

function buildTree(): Section[] {
  const sectionPaths = [...new Set(Object.keys(slideModules).map(path => path.split("/").slice(0, 3).join("/")))].sort((a, b) => prefix(a) - prefix(b));
  let global = 0;
  return sectionPaths.map(sectionPath => {
    const sectionFolder = sectionPath.split("/").at(-1)!;
    const source = rawFiles[`${sectionPath}/section.md`] ?? "";
    const slides = Object.entries(slideModules)
      .filter(([path]) => path.startsWith(`${sectionPath}/`))
      .sort(([a], [b]) => prefix(a.slice(sectionPath.length)) - prefix(b.slice(sectionPath.length)))
      .map(([path, module]) => {
        global += 1;
        const folder = path.split("/").at(-2)!;
        const folderPath = path.slice(0, path.lastIndexOf("/"));
        const notes = Object.fromEntries(Object.entries(rawFiles).filter(([file]) => file.startsWith(`${folderPath}/`) && file !== `${sectionPath}/section.md`));
        return { path, folder, title: module.slideData.title || human(folder), component: module.default, data: module.slideData, notes, global };
      });
    return { path: sectionPath, index: prefix(sectionPath), title: source.match(/^## \d+\. (.+)$/m)?.[1] ?? human(sectionFolder), source, slides };
  });
}

export function DeckWorkbench() {
  const sections = useMemo(buildTree, []);
  const allSlides = sections.flatMap(section => section.slides);
  const [sectionPath, setSectionPath] = useState(sections[0]?.path ?? "");
  const section = sections.find(item => item.path === sectionPath) ?? sections[0];
  const [slidePath, setSlidePath] = useState(section?.slides[0]?.path ?? "");
  const slide = allSlides.find(item => item.path === slidePath) ?? section?.slides[0];
  const [fullscreen, setFullscreen] = useState(false);
  const SlideComponent = slide?.component;

  function selectSection(next: Section) { setSectionPath(next.path); setSlidePath(next.slides[0]?.path ?? ""); }
  function move(delta: number) { const index = allSlides.findIndex(item => item.path === slide?.path); const next = allSlides[index + delta]; if (next) { setSlidePath(next.path); const parent = sections.find(item => item.slides.some(candidate => candidate.path === next.path)); if (parent) setSectionPath(parent.path); } }

  useEffect(() => {
    function keys(event: KeyboardEvent) {
      if (event.key === "Escape") setFullscreen(false);
      if (fullscreen && ["ArrowRight", "PageDown", " "].includes(event.key)) { event.preventDefault(); move(1); }
      if (fullscreen && ["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); move(-1); }
    }
    window.addEventListener("keydown", keys); return () => window.removeEventListener("keydown", keys);
  });

  async function exportPowerPoint() {
    const pptx = new PptxGenJS(); pptx.layout = "LAYOUT_WIDE"; pptx.author = "AI Teaching Deck Workbench"; pptx.subject = "Canonical AI Teaching Agenda";
    for (const item of allSlides) {
      const page = pptx.addSlide(); page.background = { color: "F3EFE4" };
      page.addText(item.data.kicker ?? item.data.sectionTitle, { x: .75, y: .55, w: 11.6, h: .3, fontFace: "Aptos", fontSize: 12, bold: true, color: "7C6330", charSpacing: 1.5, margin: 0 });
      page.addText(item.data.title, { x: .75, y: item.data.kind === "section" ? 1.45 : 1.0, w: 11.5, h: item.data.kind === "section" ? 1.3 : .75, fontFace: "Aptos Display", fontSize: item.data.kind === "section" ? 38 : 28, bold: true, color: "111318", breakLine: false, margin: 0, valign: "mid" });
      if (item.data.bullets?.length) page.addText(item.data.bullets.slice(0, 6).map(text => ({ text, options: { bullet: { indent: 18 }, hanging: 4, breakLine: true } })), { x: 1.0, y: 2.05, w: 10.8, h: 4.4, fontFace: "Aptos", fontSize: 20, color: "22242A", breakLine: true, margin: 0, paraSpaceAfterPt: 12, valign: "top" });
      page.addText(`${item.global}`, { x: 11.9, y: 7.05, w: .55, h: .2, fontFace: "Aptos", fontSize: 9, color: "77746C", align: "right", margin: 0 });
    }
    await pptx.writeFile({ fileName: "canonical-ai-teaching-deck.pptx" });
  }

  return <main className="workbench">
    <header className="topbar"><div className="brand">AI Teaching Deck Workbench</div><div className="topbar-note">Filesystem-backed · changes refresh automatically</div><button className="action" onClick={() => setFullscreen(true)}>Present</button><button className="action" onClick={exportPowerPoint}>Export PowerPoint</button></header>
    <div className="columns">
      <section className="column"><div className="column-head"><span className="column-title">1 · Canonical Agenda</span><span className="column-meta">{sections.length} sections</span></div><div className="scroll">{sections.map(item => <button key={item.path} className={`section-row ${item.path === section?.path ? "active" : ""}`} onClick={() => selectSection(item)}><span className="section-number">{String(item.index).padStart(3, "0")}</span><span className="section-name">{item.title}</span><span className="section-source">{item.slides.length} slides · {item.source.split("\n").filter(line => line.startsWith("-")).length} coverage points</span></button>)}</div></section>
      <section className="column"><div className="column-head"><span className="column-title">2 · Slide Notes</span><span className="column-meta">Section {section?.index}</span></div><div className="scroll">{section?.slides.map(item => <button key={item.path} className={`slide-row ${item.path === slide?.path ? "active" : ""}`} onClick={() => setSlidePath(item.path)}><span className="slide-number">{item.global}</span><span className="slide-name">{item.title}</span></button>)}{slide && <div className="notes"><h3>Files in {slide.folder}</h3>{Object.entries(slide.notes).map(([file, content]) => <div className="note-file" key={file}><div className="note-file-name">{file.split("/").at(-1)}</div><div className="note-content">{content}</div></div>)}</div>}</div></section>
      <section className="column"><div className="column-head"><span className="column-title">3 · Live Deck</span><span className="column-meta">Slide {slide?.global} of {allSlides.length}</span></div><div className="deck-panel"><div className="stage" onDoubleClick={() => setFullscreen(true)}>{SlideComponent ? <SlideRatio><SlideComponent /></SlideRatio> : <div className="empty">No slide selected.</div>}</div><div className="thumbs">{section?.slides.map(item => { const Thumb = item.component; return <button key={item.path} className={`thumb ${item.path === slide?.path ? "active" : ""}`} onClick={() => setSlidePath(item.path)} title={`Slide ${item.global}: ${item.title}`}><div className="thumb-frame"><Thumb /></div></button>; })}</div></div></section>
    </div>
    {fullscreen && SlideComponent && <div className="fullscreen"><SlideRatio><SlideComponent /></SlideRatio><div className="fs-controls"><button className="fs-button fs-close" onClick={() => setFullscreen(false)} aria-label="Exit presentation">×</button><button className="fs-button fs-prev" onClick={() => move(-1)} aria-label="Previous slide">‹</button><button className="fs-button fs-next" onClick={() => move(1)} aria-label="Next slide">›</button></div></div>}
  </main>;
}
