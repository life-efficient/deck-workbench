import { spawn } from "node:child_process";
import { access } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const DEFAULT_PORT = 43173;
const argumentsFromNpm = process.argv.slice(2);
const portFlagIndex = argumentsFromNpm.indexOf("--port");
const explicitPort = portFlagIndex >= 0 ? argumentsFromNpm[portFlagIndex + 1] : process.env.PORT;
const port = explicitPort ?? DEFAULT_PORT;
if (!port || !/^\d+$/.test(String(port)) || Number(port) < 1 || Number(port) > 65535) {
  console.error("A valid port between 1 and 65535 is required.");
  process.exit(1);
}

const forwardedArguments = portFlagIndex >= 0
  ? argumentsFromNpm.filter((_, index) => index !== portFlagIndex && index !== portFlagIndex + 1)
  : argumentsFromNpm;

const vinextBinary = path.resolve("node_modules/.bin/vinext");
try {
  await access(vinextBinary);
} catch {
  console.error("Deck Workbench dependencies are not installed. Run `npm ci`, then try again.");
  process.exit(1);
}

console.log(`Starting Deck Workbench on port ${port}. Use the final Local URL printed below.`);

const child = spawn(vinextBinary, ["dev", "--port", String(port), ...forwardedArguments], {
  env: { ...process.env, WRANGLER_LOG_PATH: ".wrangler/wrangler.log" },
  stdio: "inherit",
});

child.on("error", (error) => {
  console.error(`Unable to start Deck Workbench: ${error.message}`);
  process.exit(1);
});

child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  else process.exit(code ?? 1);
});
