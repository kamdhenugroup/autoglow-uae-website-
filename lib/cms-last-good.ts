import "server-only";
import { createHash } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const DIR = path.join(process.cwd(), ".next", "cache", "cms-last-good");
const saved = new Map<string, string>();
const hash = (s: string) => createHash("sha1").update(s).digest("hex");
const file = (key: string) => path.join(DIR, `${hash(key)}.json`);

export async function saveLastGood(key: string, body: string) {
  const sum = hash(body);
  if (saved.get(key) === sum) return;
  try {
    await mkdir(DIR, { recursive: true });
    const tmp = `${file(key)}.${process.pid}.${Math.random().toString(36).slice(2)}`;
    await writeFile(tmp, body);
    await rename(tmp, file(key));
    saved.set(key, sum);
  } catch {
    // The copy is only a safety net; never fail a page because it could not be written.
  }
}

export async function readLastGood(key: string): Promise<string | null> {
  try {
    return await readFile(file(key), "utf8");
  } catch {
    return null;
  }
}

export async function dropLastGood(key: string) {
  saved.delete(key);
  await rm(file(key), { force: true }).catch(() => {});
}
