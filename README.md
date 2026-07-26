# Deck Workbench

A local, file-backed workspace for building, reviewing, presenting, and exporting React slide decks.

## Fresh install with your agent

Copy this into Codex, Claude Code, or another terminal-capable coding agent:

```text
Install Deck Workbench by following https://github.com/life-efficient/deck-workbench/blob/main/INSTALL_FOR_AGENTS.md. Own the setup end to end: clone or safely update the app, install its exact dependencies and compatible bundled skills, verify and open the workbench, then continue directly into the guided deck-creation walkthrough. Do not stop after the technical installation.
```

## Already installed? Create a deck with your agent

Copy this prompt into a new task in your coding agent. It will verify the workbench, ask what you want to create, build the first version of the deck, and open it for review.

```text
Set up Deck Workbench for me from this repository and verify that it works on my computer.

Read the README and follow the documented setup. Check the required Node.js version, install the exact dependencies, run the verification checks, start the workbench, and confirm the bundled demo opens successfully. Reuse a working installation if one already exists, and do not overwrite any existing deck.

Once setup is verified, ask me: “What do you want to create a deck for?”

Help me describe the topic, audience, purpose, desired outcome, approximate length, and any source material or constraints. Keep this conversational—I may only have a rough idea. Do not start creating the deck until I answer.

After I answer, create a new, independently versioned deck using the workbench’s documented structure. Develop the outline, speaker notes, and React slides; use sensible visual variety and progressive reveals where they improve the presentation. Then run the checks, open the finished first draft in the live workbench, and tell me clearly that the slides are ready to review.

At that point, prompt me with: “Use your microphone and give me a brain dump of everything you want changed. You can react to the deck overall, go slide by slide, jump around, or mention half-formed ideas—do not worry about organizing the feedback.”

Wait for my brain dump. Turn it into a clear revision plan, briefly read back what you understood, then update the slides and keep the live deck open so I can review the changes. Repeat this microphone feedback loop until I say the deck is finished.

Keep deck content in its own repository and shared workbench changes in the Deck Workbench repository. Never publish, deploy, or send the deck unless I explicitly ask.
```

Deck content lives in Markdown and TSX files. The browser is a live preview and presentation surface; it is not a visual slide editor. This separation keeps outlines, speaker notes, slide code, and assets version-controlled while still providing a polished way to review and present the result.

The repository ships with a four-slide **Practical AI Literacy** demo, so a clean clone has something useful to open immediately.

## Five-minute quick start

You need Git, Node.js 22.13 or newer, and npm. If you use `nvm`, the included `.nvmrc` selects the tested Node version.

```bash
git clone https://github.com/life-efficient/deck-workbench.git
cd deck-workbench
nvm use
npm ci
npm run dev
```

If you do not use `nvm`, skip that line and confirm `node --version` reports at least `v22.13.0`.

Open the final `Local:` URL printed by the development server. It normally uses `http://localhost:43173/`; if that port is busy, the server prints the replacement URL.

You should see:

- **Outline** on the left, with a presentation selector;
- **Slide list** in the middle;
- the current **slide and speaker notes** on the right;
- style, present, and export controls in the lower-right corner.

Double-click the large slide or choose Present to enter presentation mode. Choose Export to select slides and download a `.pptx`.

## What it is intended for

Deck Workbench is designed around this loop:

1. Write the canonical structure in `outline.md`.
2. Keep section and slide-level speaker notes in Markdown.
3. Implement each fixed 1600 × 900 slide as a React component.
4. Review changes through hot reload in the browser.
5. Present with progressive reveals or export selected slides to PowerPoint.
6. Commit deck content in its own repository; commit shared app improvements here.

PowerPoint export is visual rather than natively editable: each React slide is rendered to a 1600 × 900 PNG and placed on a widescreen PowerPoint page.

For the complete file contract and working examples, read [Authoring a deck](docs/DECK_AUTHORING.md). For common setup and rendering problems, read [Troubleshooting](docs/TROUBLESHOOTING.md).

## Add a deck

Every folder directly under `decks/` is discovered automatically. Ordered names such as `010-course-name` determine presentation order.

The recommended setup is a separate deck repository inside the workbench:

```bash
git clone https://github.com/your-account/your-course.git decks/010-course-name
```

The parent repository already ignores every deck except the bundled demo. The nested deck keeps its own Git history and remote, and private course content is not added to Deck Workbench accidentally.

If the deck repository lives elsewhere, link it:

```bash
npm run link:deck -- /absolute/path/to/course-repository 010-course-name
```

The command refuses to overwrite an existing file or real directory. It also refuses an existing symbolic link unless you explicitly add `--force`, in which case only that link is replaced. On Windows it creates a directory junction.

To start a new deck, copy the bundled `decks/020-demo-ai-literacy` folder into a separate repository and link or clone it back under a new ordered name. The demo is intentionally small and exercises the complete minimum contract.

## Using the workbench

- Choose a deck or variant from the presentation selector.
- Select an outline section to jump to its first slide.
- Select a slide from the middle list or thumbnail strip.
- Read the selected slide's Markdown notes beneath the preview.
- Open Deck style to try a palette, colors, and typography. Browser changes are saved locally for that presentation; they do not rewrite deck files.
- Add private or client-specific themes under the ignored `local-themes/` directory. Follow [Local custom themes](docs/CUSTOM_THEMES.md) to create a manifest and optional scoped CSS without publishing brand material.
- In presentation mode, use Space, Right Arrow, or Page Down to reveal or advance. Use Left Arrow or Page Up to reverse, Escape to exit, and move the pointer near the bottom to reveal the navigator.
- In Export, choose individual slides or whole sections. Shift-click selects a range.

The last selected deck and slide survive a browser reload in the same tab session. Theme choices persist in that browser until its local storage is cleared.

## Repository boundaries

| Change | Commit it in |
| --- | --- |
| Outline, notes, slides, framing, variants, deck assets | The nested deck repository |
| Shared layouts, workbench UI, build scripts, tests, bundled demo | Deck Workbench |
| Private or client-specific theme manifests, CSS, and assets | Ignored `local-themes/` directory or a separate private repository |
| Temporary exports and build output | Neither; they are ignored |

This boundary is intentional: private or client-specific course material can use the public workbench without becoming part of it.

## Verification

```bash
npm run check
```

This runs lint, creates a production build, verifies the bundled deck and UI contract, checks safe external-deck linking, and tests the optional Codex skill.

Use `npm test` when you want the build and test suite without lint.

## Optional: parallel Codex section review

`skills/dispatch-deck-sections` is an optional Codex Desktop skill for creating separate, interactive section-review tasks. It is not required to run or author decks.

On macOS or Linux:

```bash
ln -s "$PWD/skills/dispatch-deck-sections" "$HOME/.codex/skills/dispatch-deck-sections"
```

Example prompt after installation:

> Use dispatch-deck-sections to open the first three sections for review.

The skill verifies the live workbench, gives each task one section, opens that section, and waits for feedback before making edits.

## License

No open-source license has been selected yet. Until one is added, use and redistribution are by direct permission from the repository owner.
