import { cp, lstat, mkdir, readdir, readlink, rename, symlink } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const argumentsFromNpm = process.argv.slice(2);
const targetFlagIndex = argumentsFromNpm.indexOf("--target");
const targetArgument = targetFlagIndex >= 0 ? argumentsFromNpm[targetFlagIndex + 1] : undefined;
const backupFlagIndex = argumentsFromNpm.indexOf("--backup-root");
const backupArgument = backupFlagIndex >= 0 ? argumentsFromNpm[backupFlagIndex + 1] : undefined;

if (!targetArgument) {
  console.error("Usage: npm run install:skills -- --target /absolute/path/to/active-agent-skills");
  process.exit(1);
}

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = path.join(repositoryRoot, "skills");
const targetRoot = path.resolve(targetArgument);
const entries = await readdir(sourceRoot, { withFileTypes: true });
const skills = [];

for (const entry of entries) {
  if (!entry.isDirectory()) continue;
  const source = path.join(sourceRoot, entry.name);
  const contract = await lstat(path.join(source, "SKILL.md")).catch(() => null);
  if (contract?.isFile()) skills.push({ name: entry.name, source });
}

if (skills.length === 0) {
  console.error(`No installable skills found under ${sourceRoot}`);
  process.exit(1);
}

await mkdir(targetRoot, { recursive: true });
const timestamp = new Date().toISOString().replaceAll(/[:.]/g, "-");
const backupRoot = path.join(
  backupArgument ? path.resolve(backupArgument) : path.join(homedir(), ".deck-workbench", "skill-backups"),
  timestamp,
);

for (const skill of skills) {
  const target = path.join(targetRoot, skill.name);
  const targetStats = await lstat(target).catch(() => null);

  if (targetStats?.isSymbolicLink()) {
    const linkedPath = path.resolve(path.dirname(target), await readlink(target));
    if (linkedPath === skill.source) {
      console.log(`Already installed ${skill.name}`);
      continue;
    }
  }

  if (targetStats) {
    await mkdir(backupRoot, { recursive: true });
    const backup = path.join(backupRoot, skill.name);
    await rename(target, backup);
    console.log(`Backed up existing ${skill.name} to ${backup}`);
  }

  try {
    await symlink(skill.source, target, process.platform === "win32" ? "junction" : "dir");
    console.log(`Linked ${skill.name}`);
  } catch (error) {
    if (!["EPERM", "EACCES", "ENOTSUP"].includes(error?.code)) throw error;
    await cp(skill.source, target, { recursive: true });
    console.log(`Copied ${skill.name}`);
  }
}

console.log(`Installed ${skills.length} Deck Workbench skill${skills.length === 1 ? "" : "s"} into ${targetRoot}`);
