import { spawn } from "node:child_process";

import { freePort } from "./free-port";

// The preferred port: STORYBOOK_PORT (a shell variable, or .env.local loaded by the package
// script through Node's --env-file-if-exists), else the app's default passed as argv.
const preferred = Number(
  process.env.STORYBOOK_PORT ?? process.argv[2] ?? "6006",
);
const port = await freePort(preferred);
if (port === null) {
  console.error(
    `Every port from ${preferred} to the end of its hundred is taken; set STORYBOOK_PORT.`,
  );
  process.exit(1);
}
if (port !== preferred) {
  console.log(`Port ${preferred} is taken; Storybook starts on ${port}.`);
}

// Storybook takes its port only from the CLI; --exact-port keeps it on the one found free.
const child = spawn(
  "storybook",
  [
    "dev",
    "-p",
    String(port),
    "--exact-port",
    "--ci",
    "--config-dir",
    ".storybook",
  ],
  { stdio: "inherit" },
);

// Stopping this launcher (Ctrl+C, kill) must stop Storybook too, not orphan it.
for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => child.kill(signal));
}
child.on("exit", (code, signal) => process.exit(code ?? (signal ? 1 : 0)));
