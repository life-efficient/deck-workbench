# Install Deck Workbench for Agents

Follow this file exactly. Own setup end to end and keep the interaction non-technical. The user should only need to approve operating-system prompts, answer the deck-creation questions, and review the slides.

Installation is not complete when the app merely starts. After verification, continue directly into the guided deck-creation walkthrough in `README.md`.

## 1. Confirm this agent can perform the installation

This flow requires a coding agent with terminal and local-file access, such as Codex or Claude Code. A normal web chat without shell access cannot clone the repository, install dependencies, register local skills, or run the workbench.

Before changing the machine, confirm that the current session can:

- run shell commands;
- read and write local files;
- keep a development process running while continuing the conversation; and
- open a local URL or provide it to the user.

If those capabilities are unavailable, stop and help the user open this prompt in a terminal-capable coding agent.

## 2. Detect the operating system and prerequisites

Deck Workbench requires:

- Git;
- Node.js 22.13.0 or newer; and
- npm.

Check what is already installed:

```sh
git --version
node --version
npm --version
```

Install only missing prerequisites using the normal package manager for the operating system. On macOS, prefer Homebrew or the user's existing Node version manager. On Windows, prefer `winget`, `nvm-windows`, or the user's existing Node version manager. On Linux or WSL, use the system package manager or an existing Node version manager.

After installation, open a fresh shell and rerun all three version checks. Do not continue until Node.js reports at least `v22.13.0`.

## 3. Clone or safely update the public repository

Prefer the current checkout when its `origin` is this repository. Otherwise use `~/projects/deck-workbench` unless the user has already chosen another projects directory.

On macOS, Linux, or WSL:

```sh
mkdir -p ~/projects

if [ -d ~/projects/deck-workbench/.git ]; then
  cd ~/projects/deck-workbench
  git remote get-url origin
  git status --short
else
  git clone https://github.com/life-efficient/deck-workbench.git ~/projects/deck-workbench
  cd ~/projects/deck-workbench
fi
```

On Windows PowerShell:

```powershell
$repoRoot = Join-Path $HOME "projects\deck-workbench"
New-Item -ItemType Directory -Force (Split-Path $repoRoot) | Out-Null

if (Test-Path (Join-Path $repoRoot ".git")) {
  Set-Location $repoRoot
  git remote get-url origin
  git status --short
} else {
  git clone https://github.com/life-efficient/deck-workbench.git $repoRoot
  Set-Location $repoRoot
}
```

If an existing checkout has uncommitted changes, preserve them and do not pull, reset, clean, or overwrite anything. Tell the user that setup will use the existing checkout and report the pending files.

If the checkout is clean and its `origin` is this repository, update it:

```sh
git pull --ff-only
```

If the destination exists but is not this Git repository, stop and choose another explicit directory with the user. Never delete or replace an unrelated folder.

## 4. Install the exact application dependencies

From the Deck Workbench repository:

```sh
npm ci
```

Use `npm ci`, not `npm install`, because the committed lockfile is the reproducible installation contract. If installation fails, fix the prerequisite or platform error and rerun it; do not delete user files or run a forced dependency upgrade.

## 5. Install compatible bundled agent skills

Deck Workbench skills live as direct child folders under `skills/`. The installer discovers every child containing a `SKILL.md`; do not maintain a hard-coded installation list.

The currently bundled `dispatch-deck-sections` skill is specifically for Codex Desktop because it creates user-visible Codex tasks. Install it when the active agent is Codex Desktop. For Claude Code or another agent, do not claim this skill is compatible: report that it was intentionally skipped and continue with the application installation and guided deck creation.

First determine the active personal-skills directory for the current agent. Common locations are:

- `~/.agents/skills`
- `~/.codex/skills`
- `~/.claude/skills`

Prefer the directory already used by the active agent. If none exists, use the documented personal-skills directory for that agent. Do not install into another agent's directory merely because it exists.

For Codex Desktop, choose the active personal-skills directory, then run the cross-platform installer:

```sh
skills_root="$HOME/.agents/skills"
npm run install:skills -- --target "$skills_root"
```

Use `~/.codex/skills` instead when that is the Codex installation's active directory. The installer scans the repository dynamically, prefers symbolic links, falls back to an exact directory copy when links are unavailable, and moves any same-named existing entry into a timestamped backup under `~/.deck-workbench/skill-backups/`.

On Windows PowerShell:

```powershell
$skillsRoot = Join-Path $HOME ".codex\skills"
npm run install:skills -- --target $skillsRoot
```

Verify the bundled skill is available:

```sh
test -f "$skills_root/dispatch-deck-sections/SKILL.md"
```

Run the verification only when Codex skill installation applies. If the agent only discovers new skills at startup, open a fresh Codex session after installation, return to this file, and continue from the next section.

## 6. Verify the clean installation

From the repository root:

```sh
npm run check
```

This must finish successfully. It verifies lint, the production build, the bundled demo, external-deck link safety, the README onboarding prompts, and the skill contract.

Do not claim the installation is ready if the build or any test fails.

## 7. Start and verify the live workbench

Before starting another process, check whether the documented local URL is already serving Deck Workbench. Reuse a healthy existing process when possible.

Otherwise start:

```sh
npm run dev
```

Keep the development process running. Capture the final `Local:` URL printed by the server; port `43173` is the default, but the server may choose another port when it is occupied.

Open that final URL and verify:

- the page returns successfully;
- **Practical AI Literacy** is available;
- the **Outline**, **Slide list**, **Slides**, and **Speaker notes** areas render; and
- the style, presentation, and export controls are present.

## 8. Continue directly into deck creation

Read the `Already installed? Create a deck with your agent` prompt at the top of `README.md`. Setup has already been verified, so continue from its question:

> What do you want to create a deck for?

Do not ask the user to paste another prompt and do not stop to deliver a technical installation report before asking this question.

After the user answers:

1. Clarify the topic, audience, purpose, desired outcome, approximate length, source material, and constraints conversationally.
2. Create a new, independently versioned deck using the documented authoring structure.
3. Build the outline, speaker notes, and React slides.
4. Run the checks and open the completed first draft in the live workbench.
5. Ask the user to use their microphone for an unstructured brain dump of everything they want changed.
6. Read back a concise revision plan, update the slides, and repeat until the user says the deck is finished.

Keep deck content in its own repository and shared application changes in Deck Workbench. Never publish, deploy, or send a deck unless the user explicitly asks.

## Completion checklist

Installation and onboarding are complete only when:

- the public repository is cloned or safely updated without overwriting local work;
- Git, Node.js 22.13.0 or newer, and npm are verified;
- `npm ci` succeeds;
- every compatible bundled skill is installed into the active agent's personal-skills directory;
- `npm run check` passes;
- the live bundled demo is verified at the actual local URL;
- the development process remains available for live review; and
- the user has been asked what they want to create a deck for.
