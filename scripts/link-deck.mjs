import { lstat, mkdir, rm, symlink } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const argumentsFromNpm = process.argv.slice(2);
const force = argumentsFromNpm.includes("--force");
const positionalArguments = argumentsFromNpm.filter(argument => argument !== "--force");
const [sourceArgument, nameArgument, ...extraArguments] = positionalArguments;

if (!sourceArgument || extraArguments.length > 0) {
  console.error("Usage: npm run link:deck -- /absolute/path/to/deck-repository [ordered-folder-name] [--force]");
  process.exit(1);
}

const source = path.resolve(sourceArgument);
const sourceStats = await lstat(source).catch(() => null);
if (!sourceStats?.isDirectory()) {
  console.error(`Deck repository not found: ${source}`);
  process.exit(1);
}

const name = nameArgument ?? path.basename(source);
if (!/^\d{3}-[a-z0-9-]+$/.test(name)) {
  console.error("Deck folder names must use an ordered prefix, for example 010-applied-ethical-ai.");
  process.exit(1);
}

const decksDirectory = path.resolve("decks");
const destination = path.join(decksDirectory, name);
if (source === destination) {
  console.error(`${name} is already located inside the workbench. No link is needed.`);
  process.exit(1);
}

await mkdir(decksDirectory, { recursive: true });
const destinationStats = await lstat(destination).catch(() => null);
if (destinationStats) {
  if (!force) {
    console.error(`Destination already exists: ${destination}`);
    console.error("Choose another ordered folder name. Use --force only to replace an existing symbolic link.");
    process.exit(1);
  }
  if (!destinationStats.isSymbolicLink()) {
    console.error(`Refusing to replace a real file or directory: ${destination}`);
    process.exit(1);
  }
  await rm(destination);
}

await symlink(source, destination, process.platform === "win32" ? "junction" : "dir");
console.log(`Linked ${name} to ${source}`);
