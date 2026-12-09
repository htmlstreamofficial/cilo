// Serves the built r/ over HTTP so the shadcn CLI can install from it:
// "@cilo": "http://localhost:4000/r/styles/{style}/{name}.json" in components.json.
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer, type Server } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

const DEFAULT_PORT = 4000;
const PREFIX = "/r/";

// The file a request path names inside `dir`, or undefined for anything outside it.
function resolveRequest(dir: string, pathname: string) {
  if (!pathname.startsWith(PREFIX)) return undefined;

  let relative: string;
  try {
    relative = decodeURIComponent(pathname.slice(PREFIX.length));
  } catch {
    return undefined;
  }
  if (relative.includes("\0") || !relative.endsWith(".json")) return undefined;

  const file = path.resolve(dir, relative);

  return file.startsWith(dir + path.sep) ? file : undefined;
}

// The shadcn CLI prints an error answer as `[error] message`.
const MESSAGES = {
  not_found: "Item not found.",
  method_not_allowed: "Only GET and HEAD are allowed.",
};

function notFound(
  method: string,
  status = 404,
  error: keyof typeof MESSAGES = "not_found",
) {
  const body = JSON.stringify({ error, message: MESSAGES[error] });
  return { status, body: method === "HEAD" ? "" : body };
}

function createRegistryServer(): Server {
  const root = path.join(repoRoot, "r");

  return createServer(async (req, res) => {
    const method = req.method ?? "GET";
    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*",
    };

    if (method !== "GET" && method !== "HEAD") {
      const { status, body } = notFound(method, 405, "method_not_allowed");
      res.writeHead(status, { ...headers, Allow: "GET, HEAD" }).end(body);
      return;
    }

    const { pathname } = new URL(req.url ?? "/", "http://localhost");
    const file = resolveRequest(root, pathname);
    const info = file ? await stat(file).catch(() => undefined) : undefined;

    if (!file || !info?.isFile()) {
      const { status, body } = notFound(method);
      res.writeHead(status, headers).end(body);
      return;
    }

    res.writeHead(200, { ...headers, "Content-Length": info.size });
    if (method === "HEAD") res.end();
    else createReadStream(file).pipe(res);
  });
}

// --port=N, --port N or PORT, else the default.
function portFrom(argv: string[], env: NodeJS.ProcessEnv) {
  const flag = argv.findIndex((arg) => arg === "--port");
  const inline = argv.find((arg) => arg.startsWith("--port="));
  const raw =
    inline?.slice("--port=".length) ??
    (flag === -1 ? undefined : argv[flag + 1]) ??
    env.PORT;
  const port = raw === undefined ? DEFAULT_PORT : Number(raw);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`invalid port: ${raw}`);
  }

  return port;
}

const port = portFrom(process.argv.slice(2), process.env);
const host = process.env.HOST ?? "localhost";

createRegistryServer().listen(port, host, () => {
  console.log(`Serving r/ at http://${host}:${port}/r/`);
  console.log(
    `components.json: "@cilo": "http://${host}:${port}/r/styles/{style}/{name}.json"`,
  );
});
