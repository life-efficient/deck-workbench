---
name: dispatch-deck-sections
description: Dispatch separate interactive Codex threads for deck sections when the user wants to review or revise multiple sections in parallel.
---

# Dispatch Deck Sections

Create bounded, user-visible section-owner threads that open the live deck first and then wait for feedback.

## Contract Checklist

- Use separate Codex threads, not local subagents, so the user can work directly with every section owner.
- Default to the first 10 outline sections, or all sections when the outline contains fewer than 10.
- Honor an explicit count, range, or section selection instead of the default.
- Verify the workbench is running and determine its actual URL before dispatching.
- Give one thread ownership of one outline section and its corresponding notes, slides, and section-local assets.
- Require every thread to start by showing the live app with its presentation, section, and first slide selected.
- Require the initial worker turn to make no edits, report ready, and wait for user feedback.
- Keep course content in its independently tracked repository and prevent workers from committing the parent workbench.
- Do not monitor, merge, or redispatch workers unless the user explicitly asks.
- Report each created thread with its section number, title, and thread directive or link.

## Workflow

1. Resolve the workbench and course repository:
   - Prefer paths explicitly supplied by the user.
   - Otherwise inspect the current repository, then `~/projects/deck-workbench` when it exists.
   - Confirm the workbench contains the application and one or more ordered folders under `decks/`.
   - Confirm the selected course folder is independently tracked or explicitly intended to be edited.
   - If several course folders are plausible and the user has not identified one, ask which presentation to use before dispatching.
   - Anti-patterns: assuming an old Documents checkout, editing a bundled demo accidentally, dispatching before resolving the presentation
2. Determine the requested sections:
   - Parse the selected course's `outline.md` numbered H2 headings in order.
   - If the user names section numbers or titles, select exactly those sections.
   - If the user requests a number, select that many sections from the beginning unless they specify another starting point or range.
   - Otherwise select the first 10 sections, or every section when fewer than 10 exist.
   - Preserve the exact section numbers and titles from the outline.
   - Anti-patterns: always dispatching 10, silently exceeding the available sections, renaming section titles, treating nested bullets as sections
3. Verify and start the live app:
   - Read the workbench run contract from `package.json` and `README.md` rather than assuming a port.
   - Check the expected local URL. If it is not responding, start the app from the workbench repository using its documented development command.
   - Capture the actual URL printed by the app and verify it returns a successful response.
   - Keep the development process running for the section-owner threads.
   - Anti-patterns: hard-coding port 3001, starting duplicate servers, reporting a URL without checking it, running from the course repository
4. Build one self-contained packet per section:
   - Include the workbench path, nested course-repository path, live URL, presentation title, exact section number and title, section notes folder, slides folder, and course GitHub remote when available.
   - Tell the worker to use the in-app browser, make it visible, select the presentation and section, select the section's first slide, and leave that view open.
   - Tell the worker to make no initial edits and stop after reporting that the section is ready.
   - Restrict later writes to the section's outline slice, notes, slide components, and local assets.
   - Require notes to be updated before or alongside slides, fixed 1600 by 900 rendering, preserved `Reveal` behavior, hot-reload review, scoped checks, and section-local commits in the course repository.
   - Forbid edits to other sections, shared workbench code, global CSS, package files, sessions, framing slides, or production platforms unless the user explicitly expands that worker's scope.
   - Anti-patterns: thin prompts that rely on parent-chat context, shared-file ownership, allowing speculative initial edits, letting workers commit the parent repository
5. Create the threads:
   - Discover `create_thread` even when it is lazily loaded, and call `list_projects` first when required by the tool contract.
   - Prefer a saved project target only when it resolves to the correct editable course or workbench checkout; otherwise use a projectless target with absolute paths in the prompt.
   - Create one user-visible thread for every selected section, up to the resolved count.
   - Do not substitute subagents unless thread creation is genuinely unavailable after discovery.
   - Anti-patterns: creating duplicate owners, using subagents by default, targeting stale repositories, omitting absolute paths from projectless prompts
6. Return control immediately:
   - Report the dispatched section list and every returned thread ID.
   - Emit the app's created-thread directives when supported.
   - State that each owner will open its section and wait for feedback.
   - Do not wait for readiness messages or read worker results unless the user asks for coordination.
   - Anti-patterns: monitoring by default, summarizing unfinished work as complete, withholding thread IDs, merging worker output into the parent unasked

## Worker Packet Requirements

Every worker prompt must contain these explicit instructions:

- `Start by showing the live app.`
- `Make no edits on the initial turn.`
- `Stop and wait for the user's feedback.`
- `Handle only Section N.`
- `Do not edit shared workbench files.`
- `Commit only the nested course repository.`
- `Keep the app open on this section so hot-reloaded changes are visible.`

## Anti-Patterns

- Dispatching against an unverified or stale local server.
- Assigning multiple workers to the same section.
- Allowing section owners to edit shared application infrastructure.
- Using archived thread IDs instead of creating fresh interactive threads.
- Including unrelated production-course writes in a slide-review packet.
- Dispatching more than 10 sections by default.
- Continuing to monitor workers after successful dispatch.

## Output

Report:

- verified workbench URL and selected presentation;
- numbered section-to-thread mapping;
- created thread IDs or created-thread directives;
- confirmation that every thread begins by showing its section and waiting;
- any section, repository, server, or thread-creation blocker.
