# Data And State

Document state ownership, persistence, imports, derived values, supported admin
configuration, and app data assumptions.

## Initial State And Loading

- Separate shell-ready state from data-ready state.
- Keep route chrome renderable before the first successful data fetch.
- Use static seed/baseline content for public surfaces when the content is
  mostly fixed and live data is only hydrating details.
- Use explicit empty states only after the relevant request resolves; before
  that, use skeletons in the affected data region.
- Treat static labels and loaded values independently. A pending count or metric
  should not force its surrounding header, label, action area, or explanatory
  copy into a skeleton state.

## Deck Theme Persistence

- Remember the latest complete theme token set separately for each deck path, including its variant: preset id, background family, primary color, secondary color, display typography, and body typography.
- Store browser-local theme preferences under the versioned `deck-workbench:themes:v1` key so future schema changes can migrate without ambiguity.
- Validate every stored token before applying it. Ignore malformed entries and fall back to the theme declared by the deck.
- Ignore a stored local preset when its ignored manifest is no longer installed, then fall back to the theme declared by the deck.
- Hydrate a deck's saved theme before enabling persistence for that deck so switching presentations cannot overwrite its saved theme with another deck's values.
