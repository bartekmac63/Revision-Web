import { describe, it, expect } from "vitest";
import path from "path";
import { getStorageDir, getTextbooksDir, getResourcesDir } from "@/lib/config";

describe("getStorageDir", () => {
  it("defaults to <cwd>/storage when STORAGE_DIR is not set", () => {
    const result = getStorageDir({});
    expect(result).toBe(path.resolve(process.cwd(), "storage"));
  });

  it("resolves a relative STORAGE_DIR", () => {
    const result = getStorageDir({ STORAGE_DIR: "./data/store" });
    expect(result).toBe(path.resolve("./data/store"));
  });

  it("resolves a Docker/Oracle absolute STORAGE_DIR", () => {
    const result = getStorageDir({ STORAGE_DIR: "/app/storage" });
    expect(result).toBe("/app/storage");
  });

  it("falls back to default when STORAGE_DIR is empty string", () => {
    const result = getStorageDir({ STORAGE_DIR: "" });
    expect(result).toBe(path.resolve(process.cwd(), "storage"));
  });

  it("falls back to default when STORAGE_DIR is whitespace", () => {
    const result = getStorageDir({ STORAGE_DIR: "   " });
    expect(result).toBe(path.resolve(process.cwd(), "storage"));
  });
});

describe("getTextbooksDir", () => {
  it("defaults to <STORAGE_DIR>/textbooks when TEXTBOOKS_DIR is not set", () => {
    const result = getTextbooksDir({});
    expect(result).toBe(path.join(path.resolve(process.cwd(), "storage"), "textbooks"));
  });

  it("resolves Windows-style forward-slash TEXTBOOKS_DIR override", () => {
    const env = { TEXTBOOKS_DIR: "C:/Users/barte/Desktop/Text_books" };
    const result = getTextbooksDir(env);
    // On Windows path.resolve keeps the drive letter; on Linux it may differ.
    // We just verify it resolves to an absolute path containing the override.
    expect(path.isAbsolute(result)).toBe(true);
    expect(result.replace(/\\/g, "/")).toContain("Text_books");
  });

  it("falls back to storage/textbooks when TEXTBOOKS_DIR is empty", () => {
    const result = getTextbooksDir({ TEXTBOOKS_DIR: "" });
    const storage = getStorageDir({});
    expect(result).toBe(path.join(storage, "textbooks"));
  });

  it("falls back to storage/textbooks when TEXTBOOKS_DIR is whitespace", () => {
    const result = getTextbooksDir({ TEXTBOOKS_DIR: "  " });
    const storage = getStorageDir({});
    expect(result).toBe(path.join(storage, "textbooks"));
  });

  it("resolves Docker absolute TEXTBOOKS_DIR (/app/storage/textbooks)", () => {
    const env = { STORAGE_DIR: "/app/storage", TEXTBOOKS_DIR: "/app/storage/textbooks" };
    expect(getTextbooksDir(env)).toBe("/app/storage/textbooks");
  });

  it("falls back to STORAGE_DIR/textbooks when only STORAGE_DIR is set", () => {
    const env = { STORAGE_DIR: "/app/storage" };
    expect(getTextbooksDir(env)).toBe("/app/storage/textbooks");
  });
});

describe("getResourcesDir", () => {
  it("is always <STORAGE_DIR>/resources", () => {
    expect(getResourcesDir({})).toBe(
      path.join(path.resolve(process.cwd(), "storage"), "resources"),
    );
    expect(getResourcesDir({ STORAGE_DIR: "/app/storage" })).toBe("/app/storage/resources");
  });
});
