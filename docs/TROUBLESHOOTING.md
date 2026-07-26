# Troubleshooting

## The development command does not start

Confirm Node.js is at least 22.13:

```bash
node --version
```

If dependencies are missing or inconsistent, install the exact lockfile:

```bash
npm ci
```

Then run `npm run dev` again.

## Port 43173 is already in use

The development server chooses the next available port. Open the final `Local:` URL it prints, not an earlier or remembered URL.

To request a particular port:

```bash
PORT=45000 npm run dev
```

or:

```bash
npm run dev -- --port 45000
```

## A deck does not appear

Check all of the following:

- the deck is a direct child of `decks/`;
- its folder starts with a three-digit order such as `010-`;
- `outline.md`, `intro.tsx`, and `outro.tsx` exist;
- `outline.md` uses exact `## 1. Title` headings;
- every ordered section folder has a direct `notes.md`;
- every slide folder has `Slide.tsx` with a default component and `slideData`.

Read the terminal and browser console for the precise construction error. A malformed `variants.json`, unknown palette, missing framing component, or missing export preset slide stops that deck from loading.

## An outline section is paired with the wrong slides

Outline sections and section folders are paired by sorted position. Compare the numbered H2 headings in `outline.md` with the `010-`, `020-`, and later folders under `section-notes/`. Add missing section-level `notes.md` files and correct the folder order.

## Linking a deck fails

`npm run link:deck` accepts an external directory and an ordered destination name:

```bash
npm run link:deck -- /absolute/path/to/deck 010-my-deck
```

It will not replace an existing real directory. Choose another name or move the existing directory yourself. If the destination is an obsolete symbolic link, add `--force` to replace that link only.

On Windows the helper creates a directory junction. If manual links are restricted by machine policy, clone or copy the deck directly under `decks/` instead.

## Changes do not appear

Save the edited file and check the development terminal for a compile error. If a new deck or new top-level file is not discovered through hot reload, stop the server and run `npm run dev` again.

## Theme or selection state is confusing

The selected deck and slide are stored in browser session storage. Theme choices are stored in browser local storage. Clear site data for the local workbench URL to reset both to the deck files' defaults.

## PowerPoint export fails

Keep the tab visible until rendering completes. Verify that all fonts and images load in the browser, then try a smaller slide selection. Exported slides are full-page PNG images inside a widescreen `.pptx`, so their text and shapes are not individually editable in PowerPoint.

If the generic alert persists, inspect the browser console for the failed image or render error.

## Verification fails

Run the full check:

```bash
npm run check
```

Fix the first reported error, then run it again. Lint warnings about intentional raw `<img>` elements may remain; errors, build failures, and test failures must not.
