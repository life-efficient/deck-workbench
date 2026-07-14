import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const skillUrl = new URL("../SKILL.md", import.meta.url);
const agentUrl = new URL("../agents/openai.yaml", import.meta.url);

test("skill has compact valid frontmatter and standard sections", async () => {
  const skill = await readFile(skillUrl, "utf8");
  const frontmatter = skill.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  assert.match(frontmatter, /^name: dispatch-deck-sections$/m);
  assert.match(frontmatter, /^description: .+$/m);
  assert.equal(frontmatter.split("\n").length, 2);
  for (const heading of ["Contract Checklist", "Workflow", "Anti-Patterns", "Output"]) assert.match(skill, new RegExp(`## ${heading}`));
  for (let step = 1; step <= 6; step += 1) assert.match(skill, new RegExp(`${step}\\. .+[\\s\\S]*?Anti-patterns:`));
});

test("contract encodes section defaults and strict worker behavior", async () => {
  const skill = await readFile(skillUrl, "utf8");
  assert.match(skill, /first 10 outline sections/);
  assert.match(skill, /explicit count, range, or section selection/);
  assert.match(skill, /Start by showing the live app/);
  assert.match(skill, /Make no edits on the initial turn/);
  assert.match(skill, /Stop and wait for the user's feedback/);
  assert.match(skill, /Do not edit shared workbench files/);
  assert.match(skill, /Do not monitor/);
});

test("agent metadata invokes the installed skill literally", async () => {
  const agent = await readFile(agentUrl, "utf8");
  assert.match(agent, /display_name: "Dispatch Deck Sections"/);
  assert.match(agent, /\$dispatch-deck-sections/);
});
