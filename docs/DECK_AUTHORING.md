# Authoring a deck

Deck Workbench treats the filesystem as the source of truth. Edit Markdown and TSX in your code editor or with an agent; keep the development server open to review the result through hot reload.

Each deck can also be opened directly at `/decks/<deck-folder-name>`. The `/decks` route opens the workbench with the saved selection, while an unknown deck-folder URL redirects to the first available deck. The workbench remembers the most recently viewed deck and slide in browser local storage; a direct deck URL takes precedence over that saved selection.

## Start from the bundled demo

The fastest reliable starting point is `decks/020-demo-ai-literacy`. Copy it into a separate repository, give it a new ordered folder name, and then clone or link that repository under `decks/`.

```text
decks/
  010-my-course/
    outline.md
    intro.tsx
    intro.md
    outro.tsx
    outro.md
    section-notes/
      010-first-section/
        notes.md
        slides/
          010-first-slide/
            Slide.tsx
            notes.md
            assets/
```

The minimum valid deck has:

- an `outline.md` with at least one exactly numbered `## N. Title` heading;
- `intro.tsx` and `outro.tsx`;
- one ordered section folder containing `notes.md`;
- one ordered slide folder containing `Slide.tsx`;
- a default React export and named `slideData` export from every TSX slide.

The adjacent Markdown files are speaker notes. Empty notes are valid, but the section-level `notes.md` file must exist because it is also how the workbench discovers the section folder.

## Outline and folder alignment

Use this exact heading pattern:

```markdown
# My course

## 1. First idea

- Canonical point
- Supporting detail

## 2. Second idea

- Another point
```

Section folders and outline sections are paired by sorted position, not by matching their text. Use sparse three-digit prefixes—`010`, `020`, `030`—and keep the number of section folders aligned with the number of numbered outline headings.

Slides are also sorted by their folder prefixes. You can insert a slide later as `015-new-slide` without renaming the rest.

## A minimal slide

A slide component lives six levels below the workbench root when it uses the standard folder structure, so it can import shared layouts like this:

```tsx
import { ProcessSlide, type SlideData } from "../../../../../../app/components/SlideCanvas";

export const slideData: SlideData = {
  kind: "content",
  title: "A clear slide title",
  bullets: ["First step", "Second step", "Third step"],
  sectionTitle: "1 · First idea",
};

export default function Slide() {
  return (
    <ProcessSlide
      section="1 · First idea"
      title="A clear slide title"
      steps={["First step", "Second step", "Third step"]}
      note="A short conclusion."
    />
  );
}
```

Start with these shared layouts from `app/components/SlideCanvas.tsx`:

- `SectionSlide` for a section divider;
- `ContentSlide` for a short bullet slide;
- `StatementSlide` or `DefinitionSlide` for one central idea;
- `ProcessSlide` for an ordered flow;
- `ComparisonSlide` for two contrasting sides;
- `GridSlide` or `ChecklistSlide` for repeated ideas.

The bundled demo contains copyable examples. Shared layouts automatically use the selected presentation title in their footer.

## Progressive reveals

Shared layouts reveal repeated items in order. For a custom slide, wrap any element with `Reveal`:

```tsx
<Reveal step={1}><Diagram /></Reveal>
<Reveal step={2}><Explanation /></Reveal>
```

Elements with the same step appear together. Thumbnails and exports always render the completed slide; presentation mode follows the numbered build steps.

## Framing and extras

The slide sequence is:

```text
intro
→ extras/pre-outline
→ section slides
→ extras/pre-outro
→ outro
```

Optional extras use the same `Slide.tsx` plus `notes.md` contract:

```text
extras/
  pre-outline/
    010-about-the-speaker/
      Slide.tsx
      notes.md
  pre-outro/
    010-next-steps/
      Slide.tsx
      notes.md
```

## Variants

Use `variants.json` when several presentations share the same outline, section slides, notes, and assets but need different framing, default styling, or export presets.

```json
{
  "variants": [
    {
      "id": "main",
      "title": "My Main Course",
      "frameRoot": ".",
      "theme": { "palette": "bio", "typography": "modern" }
    },
    {
      "id": "executive-briefing",
      "title": "Executive Briefing",
      "frameRoot": "variants/010-executive-briefing",
      "theme": { "preset": "my-private-theme" },
      "exportSlides": [
        "section-notes/010-first-section/slides/010-first-slide"
      ]
    }
  ]
}
```

Each variant needs a lowercase kebab-case `id` and title. `frameRoot` is relative to the deck folder and must contain that variant's `intro.tsx` and `outro.tsx`; it may also contain its own `extras/`.

Supported built-in palettes are `paper`, `bio`, `ink`, and `ocean`. Supported typography sets are `modern`, `editorial`, and `technical`.

To use a private or client-specific design, create an ignored local preset and reference it with `"theme": { "preset": "my-private-theme" }`. See [Local custom themes](CUSTOM_THEMES.md). A deck that references a missing preset fails during the build instead of silently rendering with the wrong theme.

`exportSlides` is optional. Its entries are slide-folder paths relative to the deck root, without `/Slide.tsx`. The workbench adds the variant's intro and outro automatically. The setting changes the initial export selection only; all slides remain visible in the workbench.

## Assets

Place deck-specific images beside the slide, typically under its `assets/` folder, or in a deck-level assets folder when several slides share them. Use browser-loadable paths and meaningful `alt` text. Verify every image in the live preview and in an exported PowerPoint before sharing.

## Definition of done

Before sharing a deck:

1. Review every slide and its speaker notes in the live workbench.
2. Run through progressive reveals in presentation mode.
3. Export the intended selection and open the `.pptx`.
4. Run `npm run check` in Deck Workbench.
5. Commit deck content in the nested deck repository and app changes in Deck Workbench.
