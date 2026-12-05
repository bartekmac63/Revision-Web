import { constants } from "node:fs";
import { lstat, open, realpath, type FileHandle } from "node:fs/promises";
import path from "node:path";
import { getResourcesDir, getStorageDir, getTextbooksDir } from "@/lib/config";

type ByteRange =
  | { kind: "none" }
  | { kind: "single"; start: number; end: number }
  | { kind: "unsatisfiable" };

export function parseByteRange(header: string | null, size: number): ByteRange {
  if (!header || !/^bytes=/i.test(header)) return { kind: "none" };

  const match = /^bytes=(\d*)-(\d*)$/i.exec(header);
  if (!match || (!match[1] && !match[2]) || size === 0) {
    return { kind: "unsatisfiable" };
  }

  const [, first, last] = match;
  if (!first) {
    const suffix = Number(last);
    return suffix > 0
      ? { kind: "single", start: Math.max(size - suffix, 0), end: size - 1 }
      : { kind: "unsatisfiable" };
  }

  const start = Number(first);
  const end = last ? Math.min(Number(last), size - 1) : size - 1;
  return start <= end ? { kind: "single", start, end } : { kind: "unsatisfiable" };
}

type OpenPdfResult =
  | { status: 200; handle: FileHandle; size: number }
  | { status: 403 | 404 };

export function isSafeSegment(segment: string): boolean {
  return (
    segment !== "" &&
    segment !== "." &&
    segment !== ".." &&
    !/[/:\\]/.test(segment) &&
    !segment.endsWith(".") &&
    !segment.endsWith(" ") &&
    !Array.from(segment).some((char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127)
  );
}

export async function openPdf([namespace, ...segments]: string[]): Promise<OpenPdfResult> {
  if (
    (namespace !== "textbooks" && namespace !== "resources") ||
    !segments.every(isSafeSegment) ||
    path.extname(segments.at(-1) ?? "").toLowerCase() !== ".pdf"
  ) {
    return { status: 403 };
  }

  const storageRoot = getStorageDir();
  const namespaceRoot = namespace === "textbooks" ? getTextbooksDir() : getResourcesDir();
  const relativeRoot = path.relative(storageRoot, namespaceRoot);
  const namespaceParts = relativeRoot ? relativeRoot.split(path.sep) : [];
  // External TEXTBOOKS_DIR is an operator-configured root. Within storage,
  // check namespace directories themselves for symlinks like any other part.
  const external = path.isAbsolute(relativeRoot) || namespaceParts[0] === "..";
  const parts = external ? segments : [...namespaceParts, ...segments];
  let handle: FileHandle | undefined;

  try {
    let candidate = await realpath(external ? namespaceRoot : storageRoot);
    for (const [index, part] of parts.entries()) {
      candidate = path.join(candidate, part);
      const entry = await lstat(candidate);
      const expectedType = index === parts.length - 1 ? entry.isFile() : entry.isDirectory();
      if (!expectedType) return { status: 403 };
    }

    // Open before streaming so the response reads the same file it validated.
    handle = await open(
      candidate,
      constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0),
    );
    const [file, current, canonical] = await Promise.all([
      handle.stat(),
      lstat(candidate),
      realpath(candidate),
    ]);
    if (
      !file.isFile() ||
      !current.isFile() ||
      file.dev !== current.dev ||
      file.ino !== current.ino ||
      path.relative(candidate, canonical) !== ""
    ) {
      return { status: 403 };
    }

    const result = { status: 200, handle, size: file.size } as const;
    handle = undefined;
    return result;
  } catch (error) {
    const { code } = error as NodeJS.ErrnoException;
    if (code === "ENOENT" || code === "ENOTDIR") return { status: 404 };
    if (code === "EACCES" || code === "EPERM" || code === "ELOOP") return { status: 403 };
    throw error;
  } finally {
    await handle?.close();
  }
}
