import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const installGuideUrl = new URL("../INSTALL_FOR_AGENTS.md", import.meta.url);
const readmeUrl = new URL("../README.md", import.meta.url);

test("README begins with a minimal agent-led fresh-install handoff", async () => {
  const readme = await readFile(readmeUrl, "utf8");
  assert.match(readme, /## Fresh install with your agent/);
  assert.match(readme, /https:\/\/github\.com\/life-efficient\/deck-workbench\/blob\/main\/INSTALL_FOR_AGENTS\.md/);
  assert.match(readme, /Do not stop after the technical installation/);
  assert.match(readme, /## Already installed\? Create a deck with your agent/);
  assert.ok(readme.indexOf("## Fresh install with your agent") < readme.indexOf("## Already installed? Create a deck with your agent"));
});

test("agent installer owns cloning, dependencies, skills, and verification", async () => {
  const guide = await readFile(installGuideUrl, "utf8");
  assert.match(guide, /git clone https:\/\/github\.com\/life-efficient\/deck-workbench\.git/);
  assert.match(guide, /npm ci/);
  assert.match(guide, /npm run install:skills/);
  assert.match(guide, /\.agents\/skills/);
  assert.match(guide, /\.codex\/skills/);
  assert.match(guide, /\.claude\/skills/);
  assert.match(guide, /dispatch-deck-sections\/SKILL\.md/);
  assert.match(guide, /specifically for Codex Desktop/);
  assert.match(guide, /npm run check/);
  assert.match(guide, /npm run dev/);
  assert.match(guide, /Practical AI Literacy/);
});

test("agent installer continues into the microphone feedback walkthrough", async () => {
  const guide = await readFile(installGuideUrl, "utf8");
  assert.match(guide, /What do you want to create a deck for\?/);
  assert.match(guide, /use their microphone for an unstructured brain dump/);
  assert.match(guide, /do not stop to deliver a technical installation report/i);
  assert.match(guide, /Never publish, deploy, or send a deck unless the user explicitly asks/);
});
