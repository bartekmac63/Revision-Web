import { lstat, readdir, realpath } from "node:fs/promises";
import path from "node:path";
import { getStorageDir, getTextbooksDir } from "@/lib/config";
import { isSafeSegment } from "@/lib/files";

export type TextbookEntry = { id: string; name: string; href: string };

async function resolveTextbookRoot(): Promise<string | null> {
  const directory = getTextbooksDir();
  const storage = getStorageDir();
  const relative = path.relative(storage, directory);
  const external = path.isAbsolute(relative) || relative.split(path.sep)[0] === "..";

  try {
    const root = await realpath(directory);
    if (!(await lstat(external ? root : directory)).isDirectory()) {
      throw new Error("Invalid textbook directory");
    }

    if (!external && path.relative(path.resolve(await realpath(storage), relative), root)) {
      throw new Error("Invalid textbook directory");
    }
    return root;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT" && !process.env.TEXTBOOKS_DIR?.trim()) {
      return null;
    }
    throw error;
  }
}

export async function listTextbooks(): Promise<TextbookEntry[]> {
  const root = await resolveTextbookRoot();
  if (root === null) return [];

  const textbooks: TextbookEntry[] = [];
  const pending: string[][] = [[]];
  while (pending.length > 0) {
    const parts = pending.pop()!;
    const directory = path.join(/*turbopackIgnore: true*/ root, ...parts);
    let entries;
    try {
      // Check the full path before reading a queued directory, which may have moved.
      if (path.relative(directory, await realpath(directory))) continue;
      entries = await readdir(directory, { withFileTypes: true });
    } catch (error) {
      const { code } = error as NodeJS.ErrnoException;
      if (parts.length > 0 && (code === "ENOENT" || code === "ENOTDIR")) continue;
      throw error;
    }

    for (const entry of entries) {
      if (entry.name.startsWith(".") || !isSafeSegment(entry.name)) continue;
      const entryParts = [...parts, entry.name];
      if (entry.isDirectory()) {
        pending.push(entryParts);
      } else if (entry.isFile() && path.extname(entry.name).toLowerCase() === ".pdf") {
        textbooks.push({
          id: entryParts.join("/"),
          name: entry.name,
          href: `/api/files/textbooks/${entryParts.map(encodeURIComponent).join("/")}`,
        });
      }
    }
  }

  return textbooks.sort((left, right) => left.id.localeCompare(right.id, "en"));
}
