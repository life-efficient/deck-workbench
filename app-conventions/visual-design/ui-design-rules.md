# UI Design Rules

Document durable UI implementation rules for rendered verification, content
hierarchy, shared primitives, control placement, compact layouts, interaction
primitives, modal behavior, responsive behavior, layout constraints, and visual
states.

## Loading Skeletons

- Fixed chrome should render first: app bars, sidebars, route headers, tabs, and
  primary navigation should not wait for data that they do not depend on.
- Replace full-page loading messages with skeletons inside the data-dependent
  region: cards, rows, metrics, tables, maps, charts, and recipient lists.
- Do not skeletonize static labels, known copy, stable buttons, page headings,
  or tabs. If a label is known and only its count/value is pending, render the
  label and skeletonize only the missing number/value.
- Match skeleton dimensions to the final component to avoid layout jumps.
- Public surfaces with mostly static content may render static baseline content
  immediately and hydrate live data in place.
- Skeletons should be visual placeholders, not extra explanatory copy.

## Deck Workbench Columns

- The three columns are `Outline`, `Notes`, and `Slides`.
- `Notes` is the ordered slide navigator. Group slide rows under visible section separators so section membership is immediately legible; include concise `Introduction` and `Closing` groups for framing slides outside the outline.
- Keep the `Notes` navigator horizontally compact: use restrained type, tight padding, and a narrow column so more viewport width remains available for the slide preview.
- Align slide numbers to the first-line baseline of their labels and use tabular numerals so rows scan cleanly.
- Keep the currently selected slide visually distinct without using a heavy accent border.
- `Slides` contains the large preview, thumbnail carousel, and the selected slide's freeform Markdown notes in that order.
- Keep selected-slide notes visible directly beneath the carousel so users do not need to scroll through the slide navigator to find them.
- Use a shadcn/Radix primitive for the presentation picker so its menu dismisses on outside click and Escape and retains accessible keyboard navigation.

## Deck Export

- Keep the top-left deck header focused on choosing the presentation; do not place export scope controls there.
- Use a single Download control in the bottom-right floating actions. It always opens the section-selection panel; the labelled `Export` button inside the panel performs the export.
- Keep the selection panel header and `Select all` row fixed; only the section rows scroll. Put the selection summary beneath `Export slides` and reserve the header's right side for a labelled `Export` button.
- Use animated, shadcn-style checkboxes for `Select all` and section rows. Support selected, unselected, and indeterminate states; use left-aligned title and slide-count copy, truncate long titles, and do not repeat section numbers in the checkbox column.
- Support Shift-click range selection between the last individually selected section and the newly clicked section, in either direction.
- Default to the entire presentation, including framing slides. Allow no sections to be selected, disable both export actions in that state, and otherwise export only the selected sections without filtering or navigating the visible deck.
- Show the active section count on the export options trigger and reset export scope to the entire presentation when switching decks.

## Deck Themes

- Treat a theme preset as a named combination of background family, primary color, secondary color, display typography, and body typography—not as a synonym for one setting.
- Keep the public built-in presets generic: Paper, Bio, Ink, and Ocean.
- Load private or client-specific themes only from the ignored `local-themes/<id>/` extension directory. Label them as local in the style panel and never copy their brand rules into tracked public CSS.
- Automatically scope optional local CSS to its active `data-deck-theme` so one theme cannot alter another deck.
- Present presets first in the Deck style panel, then expose the underlying design tokens instead of repeating the preset palette list.
- Color fine-tuning edits the primary color used for text and structural elements and the secondary color used for accents, rules, and emphasis.
- Typography fine-tuning controls display and body styles independently. Display type governs headings and large statements; body type governs paragraphs, labels, and supporting text.
- Applying a preset updates every token. Changing any token independently creates a custom combination; reselecting a preset restores its complete design system.
- Restore each deck's last-used theme when it is revisited or the workbench reloads.
- Theme controls must preview color and type, expose accessible pressed states, and remain usable in a scrollable modal at narrow viewport widths.
