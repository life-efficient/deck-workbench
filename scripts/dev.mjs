import { spawn } from "node:child_process";
import path from "node:path";
import process from "node:process";

const DEFAULT_PORT = 43173;
const argumentsFromNpm = process.argv.slice(2);
const portFlagIndex = argumentsFromNpm.indexOf("--port");
const explicitPort = portFlagIndex >= 0 ? argumentsFromNpm[portFlagIndex + 1] : process.env.PORT;
const port = explicitPort ?? DEFAULT_PORT;
if (!port || !/^\d+$/.test(String(port))) {
  console.error("A valid port is required.");
  process.exit(1);
}

const forwardedArguments = portFlagIndex >= 0
  ? argumentsFromNpm.filter((_, index) => index !== portFlagIndex && index !== portFlagIndex + 1)
  : argumentsFromNpm;

console.log(`Starting Deck Workbench: http://localhost:${port}/`);

const child = spawn(path.resolve("node_modules/.bin/vinext"), ["dev", "--port", String(port), ...forwardedArguments], {
  env: { ...process.env, WRANGLER_LOG_PATH: ".wrangler/wrangler.log" },
  stdio: "inherit",
});

child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  else process.exit(code ?? 1);
});
