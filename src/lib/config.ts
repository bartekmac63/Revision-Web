import path from "path";

/**
 * Portable path configuration for storage directories.
 *
 * Local bare-metal Windows (dev):
 *   STORAGE_DIR  = "./storage"   (default)
 *   TEXTBOOKS_DIR = "C:/Users/barte/Desktop/Text_books"  (override via .env)
 *
 * Docker Compose (local):
 *   STORAGE_DIR  = "/app/storage"
 *   Bind-mount: "C:/Users/barte/Desktop/Text_books:/app/storage/textbooks"
 *   TEXTBOOKS_DIR unset → falls back to ${STORAGE_DIR}/textbooks
 *
 * Oracle Cloud (ARM64/AMD64):
 *   STORAGE_DIR  = "/app/storage"  (persistent named volume)
 *   TEXTBOOKS_DIR unset → falls back to ${STORAGE_DIR}/textbooks
 *
 * All paths are resolved to absolute paths at runtime.
 * Never store absolute OS paths in the database — always use relative paths
 * within STORAGE_DIR / TEXTBOOKS_DIR so the SQLite database migrates cleanly.
 */

type Env = Record<string, string | undefined>;

function resolveDir(raw: string | undefined, fallback: string): string {
  const trimmed = raw?.trim();
  if (!trimmed) return path.resolve(fallback);
  return path.resolve(trimmed);
}

/** Absolute path to the root storage directory. Defaults to <cwd>/storage. */
export function getStorageDir(env: Env = process.env): string {
  return resolveDir(env.STORAGE_DIR, path.join(process.cwd(), "storage"));
}

/**
 * Absolute path to the textbooks directory.
 * Override with TEXTBOOKS_DIR (e.g. "C:/Users/barte/Desktop/Text_books" on Windows).
 * Falls back to <STORAGE_DIR>/textbooks inside Docker/Oracle.
 */
export function getTextbooksDir(env: Env = process.env): string {
  const override = env.TEXTBOOKS_DIR?.trim();
  if (override) return path.resolve(override);
  return path.join(getStorageDir(env), "textbooks");
}

/** Absolute path to the downloaded resources directory. Always <STORAGE_DIR>/resources. */
export function getResourcesDir(env: Env = process.env): string {
  return path.join(getStorageDir(env), "resources");
}
