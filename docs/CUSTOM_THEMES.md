# Local custom themes

Custom themes belong in `local-themes/`. The whole directory is ignored by Git so private brand names, colors, fonts, and styling do not become part of the public workbench repository.

## Create a theme

Copy the generic example and rename the folder:

```bash
cp -R examples/custom-theme local-themes/my-theme
```

Edit `local-themes/my-theme/theme.json`:

```json
{
  "id": "my-theme",
  "label": "My Theme",
  "description": "A private presentation theme.",
  "palette": "paper",
  "primary": "#18212b",
  "secondary": "#d4572e",
  "display": "modern",
  "body": "modern"
}
```

The folder name and `id` must match and use lowercase kebab-case. `primary` and `secondary` must be six-digit hex colors.

The supported base palettes are `paper`, `bio`, `ink`, and `ocean`. The supported typography sets are `modern`, `editorial`, and `technical`. A local theme composes these public primitives with private tokens and optional styling.

## Add optional CSS

Put theme-specific rules in `local-themes/my-theme/theme.css`. The workbench wraps the file in a CSS `@scope` tied to the theme, so write rules relative to that scope:

```css
:scope {
  --deck-bg: #fffdf7;
  --deck-muted: #66706c;
  --deck-surface: rgba(255, 255, 255, 0.72);
  --deck-line: rgba(24, 33, 43, 0.14);
}

.slide-canvas {
  background-image: linear-gradient(145deg, #fffdf7, #f1efe8);
}
```

External CSS imports are rejected. Custom font-family rules may use fonts already installed on the computer; do not put private font files or assets in tracked public folders.

Restart `npm run dev` after adding or changing a manifest. The theme appears in **Deck style** with a `Local` label.

## Make a deck use it by default

A deck variant can reference the local theme:

```json
{
  "variants": [
    {
      "id": "main",
      "title": "My presentation",
      "theme": { "preset": "my-theme" }
    }
  ]
}
```

The build fails with a clear error if that preset is unavailable. This is deliberate: a deck that depends on a private theme should not silently render with the wrong design.

## Sharing boundaries

- Share generic theme support and examples through Deck Workbench.
- Share a private theme separately with people who are allowed to use that brand.
- Never force-add `local-themes/` to this repository.
- Before publishing workbench changes, run `git status` and confirm no brand-specific rules were copied into tracked app, docs, tests, or example files.
