import net from "node:net";

// Whether nothing listens on a port, on IPv4 loopback and on every interface (Storybook binds
// 127.0.0.1; another app may hold 0.0.0.0).
async function isFree(port: number): Promise<boolean> {
  for (const host of ["127.0.0.1", "0.0.0.0"]) {
    const free = await new Promise<boolean>((resolve) => {
      const server = net.createServer();
      server.once("error", () => resolve(false));
      server.listen(port, host, () => server.close(() => resolve(true)));
    });
    if (!free) return false;
  }

  return true;
}

// The preferred port, or the next free one in its hundred (6006 → 6007 … 6099), so two
// Storybooks never collide; null when the whole hundred is taken.
export async function freePort(preferred: number): Promise<number | null> {
  const end = Math.floor(preferred / 100) * 100 + 99;
  for (let port = preferred; port <= end; port++) {
    if (await isFree(port)) return port;
  }

  return null;
}
