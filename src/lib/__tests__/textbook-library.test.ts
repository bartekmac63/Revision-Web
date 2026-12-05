import { mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET as getTextbooks } from "@/app/api/textbooks/route";
import { createSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";
import { listTextbooks } from "@/lib/textbook-library";

let fixture: string;
let textbooks: string;

beforeEach(async () => {
  fixture = await mkdtemp(path.join(tmpdir(), "revision-web-library-"));
  textbooks = path.join(fixture, "external");
  await mkdir(textbooks);
  vi.stubEnv("STORAGE_DIR", path.join(fixture, "storage"));
  vi.stubEnv("TEXTBOOKS_DIR", textbooks);
  vi.stubEnv("SITE_PASSWORD", undefined);
});

afterEach(async () => {
  vi.unstubAllEnvs();
  await rm(fixture, { recursive: true, force: true });
});

describe("textbook inventory", () => {
  it("lists visible regular PDFs recursively with encoded same-origin links", async () => {
    const nested = path.join(textbooks, "Pure Maths");
    await mkdir(nested);
    await writeFile(path.join(nested, "Algebra (AS) #1%.PDF"), "");
    await writeFile(path.join(textbooks, "Statistics.pdf"), "");
    await writeFile(path.join(textbooks, ".hidden.pdf"), "");
    await writeFile(path.join(textbooks, "chapter.txt"), "");
    await mkdir(path.join(textbooks, ".private"));
    await writeFile(path.join(textbooks, ".private", "hidden.pdf"), "");
    await writeFile(path.join(fixture, "external-file.pdf"), "");
    await symlink(path.join(fixture, "external-file.pdf"), path.join(textbooks, "linked.pdf"), "file");
    await symlink(nested, path.join(textbooks, "linked-directory"), "junction");

    expect(await listTextbooks()).toEqual([
      {
        id: "Pure Maths/Algebra (AS) #1%.PDF",
        name: "Algebra (AS) #1%.PDF",
        href: "/api/files/textbooks/Pure%20Maths/Algebra%20(AS)%20%231%25.PDF",
      },
      {
        id: "Statistics.pdf",
        name: "Statistics.pdf",
        href: "/api/files/textbooks/Statistics.pdf",
      },
    ]);
  });

  it("returns an empty inventory when the default directory is absent", async () => {
    vi.stubEnv("TEXTBOOKS_DIR", undefined);
    expect(await listTextbooks()).toEqual([]);
  });

  it("lists an explicitly configured external directory link supported by streaming", async () => {
    const linkedRoot = path.join(fixture, "linked-root");
    await symlink(textbooks, linkedRoot, "junction");
    await writeFile(path.join(textbooks, "Algebra.pdf"), "");
    vi.stubEnv("TEXTBOOKS_DIR", linkedRoot);

    expect(await listTextbooks()).toEqual([
      { id: "Algebra.pdf", name: "Algebra.pdf", href: "/api/files/textbooks/Algebra.pdf" },
    ]);
  });

  it("does not index a symlinked default textbooks directory", async () => {
    vi.stubEnv("TEXTBOOKS_DIR", undefined);
    const storage = path.join(fixture, "storage");
    await mkdir(storage);
    await writeFile(path.join(textbooks, "Algebra.pdf"), "");
    await symlink(textbooks, path.join(storage, "textbooks"), "junction");

    const result = await getTextbooks(new NextRequest("http://localhost/api/textbooks"));
    expect(result.status).toBe(503);
    expect(await result.json()).toEqual({ error: "Could not read the textbook directory" });
  });
});

describe("GET /api/textbooks", () => {
  it("requires a valid session and disables caching of the private inventory", async () => {
    await writeFile(path.join(textbooks, "Textbook.pdf"), "");
    vi.stubEnv("SITE_PASSWORD", "test-library-password");

    const denied = await getTextbooks(new NextRequest("http://localhost/api/textbooks"));
    expect(denied.status).toBe(401);

    const allowed = await getTextbooks(new NextRequest("http://localhost/api/textbooks", {
      headers: { cookie: `${SESSION_COOKIE_NAME}=${createSessionToken()}` },
    }));
    expect(allowed.status).toBe(200);
    expect(allowed.headers.get("cache-control")).toBe("private, no-store");
    expect(await allowed.json()).toEqual({
      textbooks: [
        { id: "Textbook.pdf", name: "Textbook.pdf", href: "/api/files/textbooks/Textbook.pdf" },
      ],
    });
  });
});
