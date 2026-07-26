import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";

const script = new URL("../scripts/link-deck.mjs", import.meta.url);

async function fixture() {
  const root = await mkdtemp(path.join(tmpdir(), "deck-workbench-link-test-"));
  const workbench = path.join(root, "workbench");
  const source = path.join(root, "source-deck");
  await Promise.all([
    mkdir(path.join(workbench, "decks"), { recursive: true }),
    mkdir(source, { recursive: true }),
  ]);
  await writeFile(path.join(source, "outline.md"), "# Test deck\n");
  return { root, workbench, source };
}

function run(workbench, source, name, ...argumentsFromTest) {
  return spawnSync(process.execPath, [script.pathname, source, name, ...argumentsFromTest], {
    cwd: workbench,
    encoding: "utf8",
  });
}

test("link helper creates a new external deck link", async () => {
  const { root, workbench, source } = await fixture();
  try {
    const result = run(workbench, source, "010-test-deck");
    assert.equal(result.status, 0, result.stderr);
    assert.equal(await readFile(path.join(workbench, "decks/010-test-deck/outline.md"), "utf8"), "# Test deck\n");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("link helper never replaces a real deck directory", async () => {
  const { root, workbench, source } = await fixture();
  const destination = path.join(workbench, "decks/010-test-deck");
  try {
    await mkdir(destination);
    await writeFile(path.join(destination, "keep.txt"), "keep me");
    const result = run(workbench, source, "010-test-deck", "--force");
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Refusing to replace a real file or directory/);
    assert.equal(await readFile(path.join(destination, "keep.txt"), "utf8"), "keep me");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("force replaces only an existing symbolic link", async () => {
  const { root, workbench, source } = await fixture();
  const oldSource = path.join(root, "old-source");
  const destination = path.join(workbench, "decks/010-test-deck");
  try {
    await mkdir(oldSource);
    await writeFile(path.join(oldSource, "outline.md"), "# Old deck\n");
    await symlink(oldSource, destination, process.platform === "win32" ? "junction" : "dir");
    const withoutForce = run(workbench, source, "010-test-deck");
    assert.notEqual(withoutForce.status, 0);
    assert.match(withoutForce.stderr, /Destination already exists/);
    const withForce = run(workbench, source, "010-test-deck", "--force");
    assert.equal(withForce.status, 0, withForce.stderr);
    assert.equal(await readFile(path.join(destination, "outline.md"), "utf8"), "# Test deck\n");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
