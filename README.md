# File-backed React deck workbench

A local workbench for turning canonical Markdown outlines into editable React slide decks. It supports multiple decks, reusable framing slides, freeform slide notes, progressive reveals, fullscreen presentation, and PowerPoint export without a database.

## Run it

```bash
npm install
npm run dev -- --port 3001
```

Open `http://localhost:3001/`.

## Filesystem contract

```text
decks/
  010-applied-ethical-ai/
    outline.md
    intro.tsx
    intro.md
    outro.tsx
    outro.md
    section-notes/
      010-section-name/
        notes.md
        slides/
          010-slide-name/
            Slide.tsx
            notes.md
            assets/
  020-another-deck/
    outline.md
    section-notes/...

shared-slides/
  pre-outline/
    010-about-your-instructor/{Slide.tsx,notes.md}
    020-about-the-course/{Slide.tsx,notes.md}
  pre-outro/
    010-next-steps/{Slide.tsx,notes.md}
```

Folders use sparse numeric prefixes so order is inferred from the filesystem. A deck is composed as:

```text
deck-specific cover
→ shared pre-outline slides
→ selected outline's section slides
→ shared pre-outro slides
→ deck-specific outro
```

The selector in the Outline column switches between every folder under `decks/`. Shared framing slides are automatically reused across them.

## Slide components

Every `Slide.tsx` exports a React component and `slideData`. Slides render on a fixed 1600 × 900 canvas and are uniformly scaled for thumbnails, preview, fullscreen, and export.

Wrap any React element in a numbered reveal fragment to make it part of a progressive build:

```tsx
<Reveal step={1}><Diagram /></Reveal>
<Reveal step={2}><Explanation /></Reveal>
```

Multiple elements may share a step. In fullscreen, Space or Right reveals the next step before advancing; Left reverses steps; Escape exits. Moving the pointer near the bottom reveals the slide navigator.

## Verification

```bash
npm test
```

This builds the app and verifies the multi-deck filesystem, reusable framing slides, fixed rendering, presentation controls, and progressive reveals.
