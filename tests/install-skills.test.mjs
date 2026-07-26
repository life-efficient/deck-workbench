import assert from "node:assert/strict";
import { lstat, mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";

const script = new URL("../scripts/install-skills.mjs", import.meta.url);

function run(target, backupRoot) {
  return spawnSync(process.execPath, [script.pathname, "--target", target, "--backup-root", backupRoot], {
    encoding: "utf8",
  });
}

test("skill installer discovers and installs the bundled skill", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "deck-workbench-skill-install-"));
  const target = path.join(root, "skills");
  const backupRoot = path.join(root, "backups");
  try {
    const result = run(target, backupRoot);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Installed 1 Deck Workbench skill/);
    assert.equal(
      await readFile(path.join(target, "dispatch-deck-sections/SKILL.md"), "utf8")
        .then(content => content.includes("name: dispatch-deck-sections")),
      true,
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("skill installer is idempotent for its own link", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "deck-workbench-skill-install-"));
  const target = path.join(root, "skills");
  const backupRoot = path.join(root, "backups");
  try {
    assert.equal(run(target, backupRoot).status, 0);
    const second = run(target, backupRoot);
    assert.equal(second.status, 0, second.stderr);
    assert.match(second.stdout, /Already installed dispatch-deck-sections/);
    assert.equal((await lstat(path.join(target, "dispatch-deck-sections"))).isSymbolicLink(), true);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("skill installer preserves a same-named directory before installation", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "deck-workbench-skill-install-"));
  const target = path.join(root, "skills");
  const backupRoot = path.join(root, "backups");
  const existing = path.join(target, "dispatch-deck-sections");
  try {
    await mkdir(existing, { recursive: true });
    await writeFile(path.join(existing, "keep.txt"), "preserve me");
    const result = run(target, backupRoot);
    assert.equal(result.status, 0, result.stderr);
    const backupPath = result.stdout.match(/Backed up existing dispatch-deck-sections to (.+)/)?.[1];
    assert.ok(backupPath);
    assert.equal(await readFile(path.join(backupPath, "keep.txt"), "utf8"), "preserve me");
    assert.equal(
      await readFile(path.join(target, "dispatch-deck-sections/SKILL.md"), "utf8")
        .then(content => content.includes("name: dispatch-deck-sections")),
      true,
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
