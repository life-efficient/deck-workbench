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
- Use shadcn/Radix primitives for presentation and session pickers so menus dismiss on outside click and Escape and retain accessible keyboard navigation.
