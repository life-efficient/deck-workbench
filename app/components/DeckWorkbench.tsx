"use client";

import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import type { ComponentType, CSSProperties } from "react";
import { Check, Download, Maximize2, Minus, Palette, X, ChevronLeft, ChevronRight } from "lucide-react";
import { toPng } from "html-to-image";
import PptxGenJS from "pptxgenjs";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { collectLocalThemes, scopeLocalThemeStyles } from "../lib/local-themes.mjs";
import { DeckIdentity, SlidePlayback, SlideRatio, type SlideData } from "./SlideCanvas";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

type SlideModule = { default: ComponentType; slideData: SlideData };
type Slide = { path: string; folder: string; title: string; component: ComponentType; data: SlideData; notes: string; global: number };
type Section = { path: string; order: number; number: number; title: string; notes: string; slides: Slide[]; markdown: string };
type Palette = "paper" | "bio" | "ink" | "ocean";
type Typography = "modern" | "editorial" | "technical";
type DeckTheme = { palette: Palette; typography: Typography; preset?: string };
type StoredTheme = { preset: string; palette: Palette; primary: string; secondary: string; display: Typography; body: Typography };
type StoredThemeMap = Record<string, StoredTheme>;
type StoredSelection = { deckPath: string; slidePath: string };
type ThemePreset = { id: string; label: string; description: string; palette: Palette; primary: string; secondary: string; display: Typography; body: Typography; css?: string; local?: boolean };
type DeckVariant = { id: string; title: string; frameRoot?: string; theme?: Partial<DeckTheme>; exportSlides?: string[] };
type VariantFile = { variants: DeckVariant[] };
type Deck = { path: string; root: string; order: number; title: string; outline: string; sections: Section[]; intro: Slide; outro: Slide; preOutline: Slide[]; preOutro: Slide[]; theme: DeckTheme; defaultExportSlidePaths?: string[] };
const palettes: Palette[] = ["paper", "bio", "ink", "ocean"];
const typographySets: Typography[] = ["modern", "editorial", "technical"];
const themeStorageKey = "deck-workbench:themes:v1";
const selectionStorageKey = "deck-workbench:selection:v2";
const themeLabels: Record<Palette | Typography, string> = {
  paper: "Paper",
  bio: "Bio",
  ink: "Ink",
  ocean: "Ocean",
  modern: "Modern",
  editorial: "Editorial",
  technical: "Technical",
};
const builtInThemePresets: ThemePreset[] = [
  { id: "paper", label: "Paper", palette: "paper", primary: "#16181b", secondary: "#b33a2b", display: "modern", body: "modern", description: "Warm, neutral, and direct." },
  { id: "bio", label: "Bio", palette: "bio", primary: "#183129", secondary: "#2f6b4f", display: "modern", body: "modern", description: "Calm, institutional, and grounded." },
  { id: "ink", label: "Ink", palette: "ink", primary: "#f5f3eb", secondary: "#98b7ff", display: "technical", body: "technical", description: "Dark, precise, and technical." },
  { id: "ocean", label: "Ocean", palette: "ocean", primary: "#102a37", secondary: "#167a9b", display: "editorial", body: "modern", description: "Open, reflective, and editorial." },
];
const paletteColors = Object.fromEntries(builtInThemePresets.map(preset => [preset.palette, { primary: preset.primary, secondary: preset.secondary }])) as Record<Palette, { primary: string; secondary: string }>;
const typographyDetails: Record<Typography, string> = {
  modern: "Inter · clean sans serif",
  editorial: "Georgia · expressive serif",
  technical: "Geist Mono · technical mono",
};

function isPalette(value: unknown): value is Palette { return typeof value === "string" && palettes.includes(value as Palette); }
function isTypography(value: unknown): value is Typography { return typeof value === "string" && typographySets.includes(value as Typography); }
function isHexColor(value: unknown): value is string { return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value); }
function validStoredTheme(value: unknown): StoredTheme | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const theme = value as Partial<StoredTheme>;
  if (!isPalette(theme.palette) || !isHexColor(theme.primary) || !isHexColor(theme.secondary) || !isTypography(theme.display) || !isTypography(theme.body)) return undefined;
  return { preset:typeof theme.preset === "string" ? theme.preset : theme.palette, palette: theme.palette, primary: theme.primary.toLowerCase(), secondary: theme.secondary.toLowerCase(), display: theme.display, body: theme.body };
}
function readStoredThemes(): StoredThemeMap {
  try {
    const raw = window.localStorage.getItem(themeStorageKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return Object.fromEntries(Object.entries(parsed).flatMap(([path, value]) => {
      const theme = validStoredTheme(value);
      return theme ? [[path, theme]] : [];
    }));
  } catch { return {}; }
}
function saveStoredTheme(path: string, theme: StoredTheme) {
  try { window.localStorage.setItem(themeStorageKey, JSON.stringify({ ...readStoredThemes(), [path]: theme })); } catch { /* Browser storage may be unavailable. */ }
}
function readStoredSelection(): StoredSelection | undefined {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(selectionStorageKey) ?? "null") as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return undefined;
    const selection = parsed as Partial<StoredSelection>;
    return typeof selection.deckPath === "string" && typeof selection.slidePath === "string" ? { deckPath: selection.deckPath, slidePath: selection.slidePath } : undefined;
  } catch { return undefined; }
}
function saveStoredSelection(deckPath: string, slidePath: string) {
  try { window.localStorage.setItem(selectionStorageKey, JSON.stringify({ deckPath, slidePath })); } catch { /* Browser storage may be unavailable. */ }
}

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
const variantFiles = import.meta.glob("/decks/*/variants.json", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;
const localThemeFiles = import.meta.glob("/local-themes/*/theme.json", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;
const localThemeCssFiles = import.meta.glob("/local-themes/*/theme.css", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;
const localThemePresets = collectLocalThemes(localThemeFiles, localThemeCssFiles, builtInThemePresets.map(theme => theme.id)) as ThemePreset[];
const themePresets = [...builtInThemePresets, ...localThemePresets];
const localThemeStyles = scopeLocalThemeStyles(localThemePresets);

function defaultTheme(theme: DeckTheme): StoredTheme {
  const preset = theme.preset ? themePresets.find(candidate => candidate.id === theme.preset) : undefined;
  if (theme.preset && !preset) throw new Error(`Unknown theme preset: ${theme.preset}.`);
  if (preset) return { preset:preset.id, palette:preset.palette, primary:preset.primary, secondary:preset.secondary, display:preset.display, body:preset.body };
  const colors = paletteColors[theme.palette];
  return { preset:theme.palette, palette:theme.palette, primary:colors.primary, secondary:colors.secondary, display:theme.typography, body:theme.typography };
}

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
      if (variant.exportSlides !== undefined) {
        if (!Array.isArray(variant.exportSlides) || variant.exportSlides.length === 0) throw new Error(`Deck variant ${variant.id} must provide at least one export slide.`);
        if (variant.exportSlides.some(path => !path.match(/^section-notes\/[a-z0-9-]+\/slides\/[a-z0-9-]+$/))) throw new Error(`Deck variant ${variant.id} has an unsafe export slide path.`);
        if (new Set(variant.exportSlides).size !== variant.exportSlides.length) throw new Error(`Deck variant ${variant.id} has duplicate export slides.`);
      }
      if (variant.theme?.palette && !palettes.includes(variant.theme.palette)) {
        const legacyPreset = themePresets.find(preset => preset.id === variant.theme?.palette);
        if (!legacyPreset) throw new Error(`Deck variant ${variant.id} uses an unknown palette.`);
        variant.theme = { ...variant.theme, palette:undefined, preset:legacyPreset.id };
      }
      if (variant.theme?.typography && !typographySets.includes(variant.theme.typography)) {
        const legacyPreset = themePresets.find(preset => preset.id === variant.theme?.preset || preset.id === variant.theme?.typography);
        if (!legacyPreset) throw new Error(`Deck variant ${variant.id} uses an unknown typography set.`);
        variant.theme = { ...variant.theme, typography:undefined, preset:legacyPreset.id };
      }
      if (variant.theme?.preset && !themePresets.some(preset => preset.id === variant.theme?.preset)) throw new Error(`Deck variant ${variant.id} uses an unknown theme preset.`);
      ids.add(variant.id);
    }
    return variants;
  }
  return [{ id: "default", title: outline.match(/^#\s+(.+)$/m)?.[1] ?? deckRoot.split("/").at(-1)!.replace(/^\d+-/, "").replaceAll("-", " ") }];
}
function defaultExportSlidePaths(deckRoot: string, sections: Section[], variant: DeckVariant, intro: Slide, outro: Slide): string[] | undefined {
  if (!variant.exportSlides) return undefined;
  const configuredPaths = variant.exportSlides.map(path => `${deckRoot}/${path}/Slide.tsx`);
  const availablePaths = new Set(sections.flatMap(section => section.slides.map(slide => slide.path)));
  const missingPaths = configuredPaths.filter(path => !availablePaths.has(path));
  if (missingPaths.length > 0) throw new Error(`Deck variant ${variant.id} references missing export slides: ${missingPaths.join(", ")}.`);
  return [intro.path, ...configuredPaths, outro.path];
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
        theme: { palette: variant.theme?.palette ?? "paper", typography: variant.theme?.typography ?? "modern", preset:variant.theme?.preset },
        defaultExportSlidePaths: defaultExportSlidePaths(deckRoot, sections, variant, frameSlide(introPath, introModule), frameSlide(outroPath, outroModule)),
      };
    });
  }).sort((a, b) => a.order - b.order);
}

function reSections(markdown: string) {
  return markdown.split(/(?=^## \d+\. )/m).slice(1).map(block => ({ title: block.match(/^## \d+\. (.+)$/m)?.[1] ?? "Untitled", markdown: block.trim() }));
}

const ignoreBuildStep = () => {};
function slidesForDeck(deck: Deck) {
  return [deck.intro, ...deck.preOutline, ...deck.sections.flatMap(section => section.slides), ...deck.preOutro, deck.outro];
}
function initialExportPaths(deck: Deck) {
  return deck.defaultExportSlidePaths ?? slidesForDeck(deck).map(slide => slide.path);
}
function deckFolder(deck: Deck) { return deck.root.split("/").at(-1) ?? ""; }
function deckVariant(deck: Deck) { return deck.path.split("#").at(-1) ?? ""; }
function deckFromRoute(decks: Deck[], folder: string | null, variant: string | null) {
  const candidates = decks.filter(deck => deckFolder(deck) === folder);
  return candidates.find(deck => deckVariant(deck) === variant) ?? candidates[0];
}
function deckRoute(deck: Deck, decks: Deck[]) {
  const candidates = decks.filter(candidate => candidate.root === deck.root);
  const query = candidates[0]?.path === deck.path ? "" : `?variant=${encodeURIComponent(deckVariant(deck))}`;
  return `/decks/${encodeURIComponent(deckFolder(deck))}${query}`;
}

function CompleteSlidePreview({ component: Component, deckTitle }: { component: ComponentType; deckTitle: string }) {
  return <DeckIdentity title={deckTitle}><SlidePlayback enabled={false} step={Number.POSITIVE_INFINITY} onMaxStepChange={ignoreBuildStep}><div className="complete-slide-preview"><div className="complete-slide-preview-canvas"><Component /></div></div></SlidePlayback></DeckIdentity>;
}

function Picker({ label, value, options, onChange }: { label: string; value: string; options: { value: string; label: string }[]; onChange: (value: string) => void }) {
  const selected = options.find(option => option.value === value) ?? options[0];
  return <Select value={value} onValueChange={onChange}><SelectTrigger aria-label={label}><SelectValue>{selected?.label}</SelectValue></SelectTrigger><SelectContent>{options.map(option => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}</SelectContent></Select>;
}

export function DeckWorkbench({ initialDeckFolder }: { initialDeckFolder?: string } = {}) {
  const decks = useMemo(buildDecks, []);
  const [deckPath, setDeckPath] = useState(() => deckFromRoute(decks, initialDeckFolder ?? null, null)?.path ?? decks[0]?.path ?? "");
  const activeDeck = decks.find(item => item.path === deckPath) ?? decks[0];
  const initialTheme = defaultTheme(activeDeck?.theme ?? { palette:"paper", typography:"modern" });
  const sections = activeDeck?.sections ?? [];
  const sectionSlides = sections.flatMap(section => section.slides);
  const allSlides = [activeDeck.intro, ...activeDeck.preOutline, ...sectionSlides, ...activeDeck.preOutro, activeDeck.outro].map((item, index) => ({ ...item, global: index + 1 }));
  const slideGroups = [
    { key: "introduction", label: "Introduction", slides: allSlides.filter(item => item.path === activeDeck.intro.path || activeDeck.preOutline.some(extra => extra.path === item.path)) },
    ...sections.map(item => ({ key: item.path, label: `${item.number} · ${item.title}`, slides: allSlides.filter(slideItem => item.slides.some(sectionSlide => sectionSlide.path === slideItem.path)) })),
    { key: "closing", label: "Closing", slides: allSlides.filter(item => item.path === activeDeck.outro.path || activeDeck.preOutro.some(extra => extra.path === item.path)) },
  ].filter(group => group.slides.length > 0);
  const introSlide = allSlides[0];
  const [sectionPath, setSectionPath] = useState(sections[0]?.path ?? "");
  const section = sections.find(item => item.path === sectionPath) ?? sections[0];
  const [slidePath, setSlidePath] = useState(introSlide?.path ?? "");
  const [selectionReady, setSelectionReady] = useState(false);
  const slide = allSlides.find(item => item.path === slidePath) ?? introSlide;
  const [fullscreen, setFullscreen] = useState(false);
  const [buildStep, setBuildStep] = useState(0);
  const [buildMax, setBuildMax] = useState(0);
  const [enterAtEnd, setEnterAtEnd] = useState(false);
  const [themeId, setThemeId] = useState(initialTheme.preset);
  const [palette, setPalette] = useState<Palette>(initialTheme.palette);
  const [primaryColor, setPrimaryColor] = useState(initialTheme.primary);
  const [secondaryColor, setSecondaryColor] = useState(initialTheme.secondary);
  const [displayTypography, setDisplayTypography] = useState<Typography>(initialTheme.display);
  const [bodyTypography, setBodyTypography] = useState<Typography>(initialTheme.body);
  const [themeReadyForDeck, setThemeReadyForDeck] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [selectedExportSlidePaths, setSelectedExportSlidePaths] = useState<string[]>(() => activeDeck ? initialExportPaths(activeDeck) : []);
  const [lastExportSelectedPath, setLastExportSelectedPath] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const selectedExportPathSet = new Set(selectedExportSlidePaths);
  const exportSlides = allSlides.filter(item => selectedExportPathSet.has(item.path));
  const allExportSlidesSelected = allSlides.length > 0 && exportSlides.length === allSlides.length;
  const someExportSlidesSelected = !allExportSlidesSelected && exportSlides.length > 0;
  const exportSlideCount = `${exportSlides.length} ${exportSlides.length === 1 ? "slide" : "slides"}`;
  const exportSummary = exportSlides.length === 0 ? "No slides selected" : allExportSlidesSelected ? `Entire presentation · ${exportSlideCount}` : `${exportSlideCount} selected`;
  const selectedPreset = themePresets.find(preset => preset.id === themeId);
  const activePreset = selectedPreset?.palette === palette && selectedPreset.primary === primaryColor && selectedPreset.secondary === secondaryColor && selectedPreset.display === displayTypography && selectedPreset.body === bodyTypography ? selectedPreset : undefined;
  const SlideComponent = slide?.component;
  const playbackStep = enterAtEnd ? buildMax : buildStep;

  /* eslint-disable react-hooks/set-state-in-effect */
  useLayoutEffect(() => {
    const requestedDeck = deckFromRoute(decks, initialDeckFolder ?? null, new URLSearchParams(window.location.search).get("variant"));
    if (initialDeckFolder && !requestedDeck) {
      const firstDeck = decks[0];
      if (firstDeck) window.location.replace(deckRoute(firstDeck, decks));
      return;
    }
    const stored = readStoredSelection();
    const selectedDeck = requestedDeck ?? (stored ? decks.find(item => item.path === stored.deckPath) : undefined);
    if (selectedDeck) {
      const storedSlides = [selectedDeck.intro, ...selectedDeck.preOutline, ...selectedDeck.sections.flatMap(item => item.slides), ...selectedDeck.preOutro, selectedDeck.outro];
      const storedSlide = stored?.deckPath === selectedDeck.path ? storedSlides.find(item => item.path === stored.slidePath) : undefined;
      if (storedSlide) {
        const storedSection = selectedDeck.sections.find(item => item.slides.some(candidate => candidate.path === storedSlide.path));
        setDeckPath(selectedDeck.path);
        setSlidePath(storedSlide.path);
        setSectionPath(storedSection?.path ?? selectedDeck.sections[0]?.path ?? "");
        setSelectedExportSlidePaths(initialExportPaths(selectedDeck));
      } else {
        setDeckPath(selectedDeck.path);
        setSlidePath(selectedDeck.intro.path);
        setSectionPath(selectedDeck.sections[0]?.path ?? "");
        setSelectedExportSlidePaths(initialExportPaths(selectedDeck));
      }
    }
    setSelectionReady(true);
  }, [decks, initialDeckFolder]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function selectDeck(nextPath: string, updateUrl = true) { const next = decks.find(item => item.path === nextPath) ?? decks[0]; setThemeReadyForDeck(""); setDeckPath(next.path); setSectionPath(next.sections[0]?.path ?? ""); setSlidePath(next.intro.path); setSelectedExportSlidePaths(initialExportPaths(next)); setLastExportSelectedPath(null); setExportMenuOpen(false); applyTheme(defaultTheme(next.theme)); resetBuild(); if (updateUrl) window.history.pushState({}, "", deckRoute(next, decks)); }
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
  function applyTheme(theme: StoredTheme) { setThemeId(theme.preset); setPalette(theme.palette); setPrimaryColor(theme.primary); setSecondaryColor(theme.secondary); setDisplayTypography(theme.display); setBodyTypography(theme.body); }
  function applyThemePreset(preset: ThemePreset) { applyTheme({ preset:preset.id, palette:preset.palette, primary:preset.primary, secondary:preset.secondary, display:preset.display, body:preset.body }); }
  function applyHexColor(value: string, apply: (color: string) => void) { const color = value.trim(); if (/^#[0-9a-f]{6}$/i.test(color)) apply(color.toLowerCase()); }
  function toggleExportAll() {
    setSelectedExportSlidePaths(allExportSlidesSelected ? [] : allSlides.map(item => item.path));
    setLastExportSelectedPath(null);
  }
  function toggleExportGroup(paths: string[]) {
    const groupSelected = paths.every(path => selectedExportPathSet.has(path));
    setSelectedExportSlidePaths(groupSelected ? selectedExportSlidePaths.filter(path => !paths.includes(path)) : [...new Set([...selectedExportSlidePaths, ...paths])]);
    setLastExportSelectedPath(null);
  }
  function toggleExportSlide(path: string, selectRange = false) {
    const current = selectedExportSlidePaths;
    const selectablePaths = allSlides.map(item => item.path);
    if (selectRange && lastExportSelectedPath) {
      const anchorIndex = selectablePaths.indexOf(lastExportSelectedPath);
      const currentIndex = selectablePaths.indexOf(path);
      if (anchorIndex >= 0 && currentIndex >= 0) {
        const range = selectablePaths.slice(Math.min(anchorIndex, currentIndex), Math.max(anchorIndex, currentIndex) + 1);
        const next = [...new Set([...current, ...range])];
        setSelectedExportSlidePaths(next);
        setLastExportSelectedPath(path);
        return;
      }
    }
    const wasSelected = current.includes(path);
    const next = current.includes(path) ? current.filter(item => item !== path) : [...current, path];
    setSelectedExportSlidePaths(next);
    if (!wasSelected) setLastExportSelectedPath(path);
  }

  useEffect(() => {
    if (!activeDeck?.path) return;
    const fallback = defaultTheme(activeDeck.theme);
    const stored = readStoredThemes()[activeDeck.path];
    applyTheme(stored && themePresets.some(preset => preset.id === stored.preset) ? stored : fallback);
    // The readiness flag prevents the persistence effect from overwriting a newly loaded deck with stale theme state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setThemeReadyForDeck(activeDeck.path);
  }, [activeDeck?.path, activeDeck?.theme]);

  useEffect(() => {
    if (!activeDeck?.path || themeReadyForDeck !== activeDeck.path) return;
    saveStoredTheme(activeDeck.path, { preset:themeId, palette, primary: primaryColor, secondary: secondaryColor, display: displayTypography, body: bodyTypography });
  }, [activeDeck?.path, themeReadyForDeck, themeId, palette, primaryColor, secondaryColor, displayTypography, bodyTypography]);

  useEffect(() => {
    if (!selectionReady || !activeDeck?.path || !slide?.path) return;
    saveStoredSelection(activeDeck.path, slide.path);
  }, [selectionReady, activeDeck?.path, slide?.path]);

  useEffect(() => {
    function restoreRoute() {
      const next = deckFromRoute(decks, window.location.pathname.split("/").filter(Boolean).at(-1) ?? null, new URLSearchParams(window.location.search).get("variant"));
      if (next && next.path !== activeDeck?.path) {
        setThemeReadyForDeck("");
        setDeckPath(next.path);
        setSectionPath(next.sections[0]?.path ?? "");
        setSlidePath(next.intro.path);
        setSelectedExportSlidePaths(initialExportPaths(next));
        setLastExportSelectedPath(null);
        setExportMenuOpen(false);
        resetBuild();
      }
    }
    window.addEventListener("popstate", restoreRoute);
    return () => window.removeEventListener("popstate", restoreRoute);
  }, [decks, activeDeck?.path]);

  useEffect(() => {
    function keys(event: KeyboardEvent) {
      if (event.key === "Escape") setFullscreen(false);
      if (fullscreen && ["ArrowRight", "PageDown", " "].includes(event.key)) { event.preventDefault(); advance(1); }
      if (fullscreen && ["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); advance(-1); }
    }
    window.addEventListener("keydown", keys); return () => window.removeEventListener("keydown", keys);
  });

  async function exportPowerPoint() {
    if (exporting || exportSlides.length === 0) return;
    setExporting(true);
    try {
      await document.fonts.ready;
      const canvases = Array.from(document.querySelectorAll<HTMLElement>("[data-export-slide]"));
      if (canvases.length !== exportSlides.length) throw new Error("The rendered export deck is incomplete.");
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
      const selectionSlug = allExportSlidesSelected ? "" : `-${exportSlides.length}-slides`;
      const fileName = `${activeDeck?.path.split("#").at(-1) ?? "teaching-deck"}${selectionSlug}.pptx`;
      await pptx.writeFile({ fileName });
      setExportMenuOpen(false);
    } catch (error) {
      console.error(error);
      window.alert("The PowerPoint export could not be completed. Please try again.");
    } finally {
      setExporting(false);
    }
  }

  return <main className="workbench" data-deck-theme={themeId} data-deck-palette={palette} data-deck-font={displayTypography === bodyTypography ? displayTypography : "custom"} data-deck-display-font={displayTypography} data-deck-body-font={bodyTypography} data-deck-variant={activeDeck?.path.split("#").at(-1)} style={{ "--deck-ink":primaryColor, "--deck-accent":secondaryColor } as CSSProperties}>
    {localThemeStyles && <style>{localThemeStyles}</style>}
    <div className="columns">
      <section className="column canonical-column"><div className="column-head deck-picker"><span>Outline</span><div className="picker-stack"><Picker label="Select presentation" value={activeDeck?.path} onChange={selectDeck} options={decks.map(item => ({ value:item.path, label:item.title }))} /></div></div><div className="canonical-scroll">{sections.map(item => <article key={item.path} className={`canonical-section ${item.path === section?.path ? "active" : ""}`} onClick={() => selectSection(item)}><ReactMarkdown remarkPlugins={[remarkGfm]}>{item.markdown}</ReactMarkdown></article>)}</div></section>
      <section className="column notes-column"><div className="column-head"><span>Slide list</span></div><nav className="slide-list slide-list-scroll">{slideGroups.map(group => <section className="slide-section-group" key={group.key}><h2 className="slide-section-label">{group.label}</h2>{group.slides.map(item => <button key={item.path} className={`slide-row ${item.path === slide?.path ? "active" : ""}`} onClick={() => selectSlide(item)}><span>{item.global}</span><strong>{item.title}</strong></button>)}</section>)}</nav></section>
      <section className="column deck-column"><div className="column-head"><span>Slides · {slide?.global} of {allSlides.length}</span></div><div className="deck-panel"><div className="stage" onDoubleClick={openPresentation}>{SlideComponent && <DeckIdentity title={activeDeck.title}><SlideRatio><SlideComponent /></SlideRatio></DeckIdentity>}</div><div className="thumbs">{allSlides.map(item => <button key={item.path} className={`thumb ${item.path === slide?.path ? "active" : ""}`} onClick={() => selectSlide(item)} aria-label={`Slide ${item.global}: ${item.title}`}><div className="thumb-frame"><CompleteSlidePreview component={item.component} deckTitle={activeDeck.title} /></div><span>{item.global}</span></button>)}</div><div className="notes-current deck-slide-notes"><h2>Speaker notes</h2>{slide?.notes ? <div className="slide-notes"><ReactMarkdown remarkPlugins={[remarkGfm]}>{slide.notes}</ReactMarkdown></div> : <p className="notes-empty">No notes for this slide.</p>}</div></div></section>
    </div>
    {exportMenuOpen && <div className="export-menu-dismiss" onClick={() => setExportMenuOpen(false)} aria-hidden="true" />}
    <div className="floating-actions"><button onClick={() => setSettingsOpen(true)} title="Deck style" aria-label="Deck style"><Palette size={17} /></button><button onClick={openPresentation} title="Present" aria-label="Present"><Maximize2 size={17} /></button><span className="export-action"><button className="export-panel-trigger" onClick={() => setExportMenuOpen(open => !open)} title="Export slides" aria-label="Export slides" aria-expanded={exportMenuOpen}><Download size={17} /></button>{exportMenuOpen && <div className="export-menu" role="dialog" aria-label="Choose slides to export"><div className="export-menu-head"><span><strong>Export slides</strong><small>{exportSummary}</small></span><button className="export-menu-submit" onClick={exportPowerPoint} disabled={exporting || exportSlides.length === 0}>{exporting ? "Exporting…" : "Export"}</button></div><button className="export-select-all" onClick={toggleExportAll} role="checkbox" aria-checked={someExportSlidesSelected ? "mixed" : allExportSlidesSelected}><span className={`export-checkbox ${allExportSlidesSelected || someExportSlidesSelected ? "checked" : ""}`}>{someExportSlidesSelected ? <Minus size={13} /> : allExportSlidesSelected ? <Check size={13} /> : null}</span><span><strong>Select all</strong><small>Include all presentation content</small></span></button><div className="export-section-list">{slideGroups.map(group => { const groupPaths = group.slides.map(item => item.path); const selectedCount = groupPaths.filter(path => selectedExportPathSet.has(path)).length; const selected = selectedCount === groupPaths.length; const partial = selectedCount > 0 && !selected; return <section className="export-slide-group" key={group.key}><button className={`export-group-toggle ${selected || partial ? "selected" : ""}`} onClick={() => toggleExportGroup(groupPaths)} role="checkbox" aria-checked={partial ? "mixed" : selected}><span className={`export-checkbox ${selected || partial ? "checked" : ""}`}>{partial ? <Minus size={13} /> : selected ? <Check size={13} /> : null}</span><span className="export-section-copy"><strong>{group.label}</strong><small>{selectedCount} of {group.slides.length} selected</small></span></button><div className="export-slide-options">{group.slides.map(item => { const slideSelected = selectedExportPathSet.has(item.path); return <button key={item.path} className={slideSelected ? "selected" : ""} onClick={event => toggleExportSlide(item.path, event.shiftKey)} role="checkbox" aria-checked={slideSelected} title="Shift-click to select a range"><span className={`export-checkbox ${slideSelected ? "checked" : ""}`}>{slideSelected && <Check size={13} />}</span><span><strong>{item.global}. {item.title}</strong></span></button>; })}</div></section>; })}</div></div>}</span></div>
    {settingsOpen && <div className="modal-backdrop" onClick={() => setSettingsOpen(false)}><div className="style-modal" role="dialog" aria-modal="true" aria-label="Deck style settings" onClick={event => event.stopPropagation()}><div className="modal-head"><div><h2>Deck style</h2><p>{activePreset ? `${activePreset.label} theme` : "Custom colors and type"}</p></div><button onClick={() => setSettingsOpen(false)} aria-label="Close deck style"><X size={18} /></button></div><div className="setting-group"><div className="setting-heading"><h3>Theme presets</h3><span>Complete design systems</span></div><div className="theme-preset-grid">{themePresets.map(preset => <button key={preset.id} className={activePreset?.id === preset.id ? "selected" : ""} onClick={() => applyThemePreset(preset)} aria-label={`Use ${preset.label} theme`} aria-pressed={activePreset?.id === preset.id}><span className={`theme-preview ${preset.palette}`} data-theme-font={preset.display} style={{ color:preset.secondary }}><i>Aa</i><b /></span><span className="theme-preset-copy"><strong>{preset.label}{preset.local ? " · Local" : ""}</strong><small>{preset.description}</small><em>{themeLabels[preset.display]} display · {themeLabels[preset.body]} body</em></span>{activePreset?.id === preset.id && <Check size={16} />}</button>)}</div></div><div className="style-divider"><span>Fine tune</span></div><div className="setting-group"><div className="setting-heading"><h3>Colors</h3><span>Edit design tokens directly</span></div><div className="color-editor-grid"><label className="color-editor"><input type="color" value={primaryColor} onChange={event => setPrimaryColor(event.target.value)} aria-label="Primary color picker" /><span><strong>Primary color</strong><small>Main text and structural elements</small></span><input key={`primary-${primaryColor}`} className="color-hex-input" defaultValue={primaryColor.toUpperCase()} onBlur={event => applyHexColor(event.target.value, setPrimaryColor)} onKeyDown={event => { if (event.key === "Enter") event.currentTarget.blur(); }} aria-label="Primary color hex" /></label><label className="color-editor"><input type="color" value={secondaryColor} onChange={event => setSecondaryColor(event.target.value)} aria-label="Secondary color picker" /><span><strong>Secondary color</strong><small>Accents, rules, and emphasis</small></span><input key={`secondary-${secondaryColor}`} className="color-hex-input" defaultValue={secondaryColor.toUpperCase()} onBlur={event => applyHexColor(event.target.value, setSecondaryColor)} onKeyDown={event => { if (event.key === "Enter") event.currentTarget.blur(); }} aria-label="Secondary color hex" /></label></div><button className="token-reset" onClick={() => { const preset = selectedPreset ?? builtInThemePresets.find(candidate => candidate.palette === palette)!; setPrimaryColor(preset.primary); setSecondaryColor(preset.secondary); }}>Reset colors to {selectedPreset?.label ?? themeLabels[palette]}</button></div><div className="setting-group"><div className="setting-heading"><h3>Typography</h3><span>Choose display and body independently</span></div><div className="type-role"><div className="type-role-head"><strong>Display style</strong><span>Headings and large statements</span></div><div className="type-choice-grid">{typographySets.map(option => <button key={option} className={displayTypography === option ? "selected" : ""} onClick={() => setDisplayTypography(option)} aria-label={`Use ${themeLabels[option]} display style`} aria-pressed={displayTypography === option}><span className={`type-sample ${option}`}>Ag</span><span><strong>{themeLabels[option]}</strong><small>{typographyDetails[option]}</small></span>{displayTypography === option && <Check size={15} />}</button>)}</div></div><div className="type-role"><div className="type-role-head"><strong>Body style</strong><span>Paragraphs, labels, and supporting text</span></div><div className="type-choice-grid">{typographySets.map(option => <button key={option} className={bodyTypography === option ? "selected" : ""} onClick={() => setBodyTypography(option)} aria-label={`Use ${themeLabels[option]} body style`} aria-pressed={bodyTypography === option}><span className={`type-sample ${option}`}>Ag</span><span><strong>{themeLabels[option]}</strong><small>{typographyDetails[option]}</small></span>{bodyTypography === option && <Check size={15} />}</button>)}</div></div></div></div></div>}
    <div className="export-slides" aria-hidden="true">{exportSlides.map(item => { const Component = item.component; return <div className="export-slide" data-export-slide={item.global} key={item.path}><DeckIdentity title={activeDeck.title}><SlidePlayback enabled={false} step={Number.POSITIVE_INFINITY} onMaxStepChange={ignoreBuildStep}><Component /></SlidePlayback></DeckIdentity></div>; })}</div>
    {fullscreen && SlideComponent && <div className="fullscreen"><DeckIdentity title={activeDeck.title}><SlidePlayback enabled step={playbackStep} onMaxStepChange={step => setBuildMax(current => Math.max(current, step))}><SlideRatio><SlideComponent /></SlideRatio></SlidePlayback></DeckIdentity><div className="fs-controls"><button className="fs-close" onClick={() => setFullscreen(false)} aria-label="Exit presentation"><X /></button><button className="fs-prev" onClick={() => advance(-1)} aria-label="Previous part"><ChevronLeft /></button><button className="fs-next" onClick={() => advance(1)} aria-label="Next part"><ChevronRight /></button></div><div className="fs-carousel-zone" aria-label="Slide navigator"><div className="fs-carousel">{allSlides.map(item => <button key={item.path} className={`fs-thumb ${item.path === slide.path ? "active" : ""}`} onClick={() => selectSlide(item)} aria-label={`Go to slide ${item.global}: ${item.title}`}><div className="fs-thumb-frame"><CompleteSlidePreview component={item.component} deckTitle={activeDeck.title} /></div><span>{item.global}</span></button>)}</div></div></div>}
  </main>;
}
