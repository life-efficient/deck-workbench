import { lstat, mkdir, rm, symlink } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const [sourceArgument, nameArgument] = process.argv.slice(2);

if (!sourceArgument) {
  console.error("Usage: npm run link:deck -- /absolute/path/to/deck-repository [ordered-folder-name]");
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
await mkdir(decksDirectory, { recursive: true });
await rm(destination, { recursive: true, force: true });
await symlink(source, destination, "dir");
console.log(`Linked ${name} to ${source}`);
