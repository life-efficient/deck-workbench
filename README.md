# File-backed React deck workbench

A local workbench for turning canonical Markdown outlines into editable React slide decks. It supports multiple decks, optional deck-specific framing slides, independently exportable sessions, freeform slide notes, progressive reveals, fullscreen presentation, and PowerPoint export without a database.

The workbench and private course content are versioned separately. This repository includes only generic application code and demonstration content. Private deck repositories can be linked locally without becoming part of this repository.

## Run it

```bash
npm install
npm run dev -- --port 3001
```

Open `http://localhost:3001/`.

## Link an external deck

```bash
npm run link:deck -- /absolute/path/to/course-repository 010-course-name
```

The command creates a local filesystem link under `decks/`. Add the chosen deck folder name to `.gitignore` when the deck must remain private. Linked React slides are compiled and refreshed like built-in decks, but their files and Git history stay in their own repository.

## Filesystem contract

```text
decks/
  010-private-course/  -> /path/to/private-course-repository
    outline.md
    intro.tsx
    intro.md
    outro.tsx
    outro.md
    sessions.json
    extras/
      pre-outline/
        010-about-your-instructor/{Slide.tsx,notes.md}
      pre-outro/
        010-next-steps/{Slide.tsx,notes.md}
    section-notes/
      010-section-name/
        notes.md
        slides/
          010-slide-name/
            Slide.tsx
            notes.md
            assets/
  020-demo-deck/
    outline.md
    section-notes/...
```

Folders use sparse numeric prefixes so order is inferred from the filesystem. A deck is composed as:

```text
deck-specific cover
→ optional deck-specific pre-outline slides
→ selected outline's section slides
→ optional deck-specific pre-outro slides
→ deck-specific outro
```

The custom selectors in the Outline column switch between every folder under `decks/` and the sessions declared in that deck's `sessions.json`. A session identifies an inclusive range of outline section numbers and whether to include the deck's optional pre-outline and pre-outro material. Selecting a session filters both the rendered outline and slide sequence; PowerPoint export uses that same sequence.

Optional slides belong to one deck. Copying one into another deck is an explicit editorial choice rather than an automatic global dependency.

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

This builds the app and verifies the multi-deck filesystem, deck-specific framing slides, session ranges, fixed rendering, presentation controls, and progressive reveals.
