import fs from "node:fs/promises";

async function exists(directory: string): Promise<boolean> {
  try {
    await fs.stat(directory);

    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;

    return false;
  }
}

export async function recoverPublication(outRoot: string): Promise<void> {
  const previous = `${outRoot}.previous`;
  if (!(await exists(previous))) return;
  if (await exists(outRoot)) {
    await fs.rm(previous, { recursive: true });
  } else {
    await fs.rename(previous, outRoot);
  }
}

export async function publishDirectory(
  staging: string,
  outRoot: string,
): Promise<void> {
  const previous = `${outRoot}.previous`;
  const hadOutput = await exists(outRoot);
  if (hadOutput) await fs.rename(outRoot, previous);
  try {
    await fs.rename(staging, outRoot);
  } catch (error) {
    if (hadOutput) await fs.rename(previous, outRoot);

    throw error;
  }

  if (hadOutput) await fs.rm(previous, { recursive: true });
}
