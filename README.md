# File-backed React deck workbench

A local workbench for turning canonical Markdown outlines into editable React slide decks. It supports multiple decks, optional deck-specific framing slides, independently exportable sessions, freeform slide notes, progressive reveals, fullscreen presentation, and PowerPoint export without a database.

This repository is public and ships with a small AI-literacy demo deck. Use it as the app, then add your own deck repository locally when you want to edit or present private course material. The workbench does not require that deck content to be committed here.

The workbench and private course content are versioned separately. This repository includes only generic application code and demonstration content. Private course repositories can be cloned inside `decks/` without becoming part of the workbench repository.

## Run it

```bash
npm install
npm run dev
```

The workbench opens at `http://localhost:43173/` by default. To request a different port, use `PORT=45000 npm run dev` or `npm run dev -- --port 45000`.

## Add your own deck repository

```bash
git clone git@github.com:your-account/private-course.git decks/010-course-name
```

Add the chosen deck folder name to the workbench `.gitignore` (as this repository does for the Applied Ethical AI course). The nested course folder keeps its own `.git` directory, history, and remote. Its React slides are compiled and refreshed like bundled decks, while the parent workbench never tracks its contents.

For a course repository stored elsewhere on the machine, the optional link command remains available:

```bash
npm run link:deck -- /absolute/path/to/course-repository 010-course-name
```

## Filesystem contract

```text
decks/
  010-private-course/  # independent, ignored Git repository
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

## Included skill

`skills/dispatch-deck-sections` creates separate interactive Codex tasks for parallel section review. Install it by linking the repository-owned folder into the active Codex skills directory:

```bash
ln -s "$PWD/skills/dispatch-deck-sections" "$HOME/.codex/skills/dispatch-deck-sections"
```

The skill defaults to the first 10 outline sections unless the user requests another count, range, or selection.
