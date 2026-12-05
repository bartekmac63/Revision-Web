import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { NextRequest } from "next/server";
import { GET as fileGet, HEAD as fileHead } from "@/app/api/files/[...path]/route";
import { createSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";
import { parseByteRange } from "@/lib/files";

let tmpRoot: string;
let storageDir: string;
let externalTextbooksDir: string;
let outsideFile: string;
let prevStorageDir: string | undefined;
let prevTextbooksDir: string | undefined;

const SAMPLE_CONTENT = "0123456789ABCDEF"; // 16 bytes

beforeAll(() => {
  vi.stubEnv("SITE_PASSWORD", undefined);
  tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "revision-web-files-api-"));
  storageDir = path.join(tmpRoot, "storage");
  externalTextbooksDir = path.join(tmpRoot, "external-textbooks");
  const resourcesDir = path.join(storageDir, "resources", "pmt");

  fs.mkdirSync(externalTextbooksDir, { recursive: true });
  fs.mkdirSync(resourcesDir, { recursive: true });

  fs.writeFileSync(path.join(externalTextbooksDir, "pure-y1.pdf"), SAMPLE_CONTENT);
  fs.writeFileSync(path.join(externalTextbooksDir, "empty.pdf"), "");
  fs.writeFileSync(path.join(externalTextbooksDir, "100% complete.pdf"), SAMPLE_CONTENT);
  fs.writeFileSync(path.join(externalTextbooksDir, "xss.html"), "<script>alert(1)</script>");
  fs.writeFileSync(path.join(resourcesDir, "notes.pdf"), "PDF-NOTES-DATA");

  outsideFile = path.join(tmpRoot, "secret.pdf");
  fs.writeFileSync(outsideFile, "SECRET-OUTSIDE");
  fs.symlinkSync(outsideFile, path.join(externalTextbooksDir, "escape-link.pdf"));
  fs.symlinkSync(resourcesDir, path.join(externalTextbooksDir, "linked-directory"), "dir");

  prevStorageDir = process.env.STORAGE_DIR;
  prevTextbooksDir = process.env.TEXTBOOKS_DIR;
  process.env.STORAGE_DIR = storageDir;
  process.env.TEXTBOOKS_DIR = externalTextbooksDir;
});

afterAll(() => {
  vi.unstubAllEnvs();
  if (prevStorageDir === undefined) delete process.env.STORAGE_DIR;
  else process.env.STORAGE_DIR = prevStorageDir;

  if (prevTextbooksDir === undefined) delete process.env.TEXTBOOKS_DIR;
  else process.env.TEXTBOOKS_DIR = prevTextbooksDir;

  fs.rmSync(tmpRoot, { recursive: true, force: true });
});

function callFileGet(segments: string[], headers?: Record<string, string>) {
  const req = new NextRequest(`http://localhost:3000/api/files/${segments.join("/")}`, {
    headers,
  });
  return fileGet(req, { params: Promise.resolve({ path: segments }) });
}

function callFileHead(segments: string[], headers?: Record<string, string>) {
  const req = new NextRequest(`http://localhost:3000/api/files/${segments.join("/")}`, {
    method: "HEAD",
    headers,
  });
  return fileHead(req, { params: Promise.resolve({ path: segments }) });
}

describe("parseByteRange", () => {
  it("parses closed, open, suffix, and clamped ranges", () => {
    expect(parseByteRange(null, 16)).toEqual({ kind: "none" });
    expect(parseByteRange("bytes=0-4", 16)).toEqual({ kind: "single", start: 0, end: 4 });
    expect(parseByteRange("bytes=10-", 16)).toEqual({ kind: "single", start: 10, end: 15 });
    expect(parseByteRange("bytes=-4", 16)).toEqual({ kind: "single", start: 12, end: 15 });
    expect(parseByteRange("bytes=12-999", 16)).toEqual({ kind: "single", start: 12, end: 15 });
  });

  it("flags invalid or out-of-bounds ranges as unsatisfiable", () => {
    expect(parseByteRange("bytes=16-20", 16)).toEqual({ kind: "unsatisfiable" });
    expect(parseByteRange("bytes=8-4", 16)).toEqual({ kind: "unsatisfiable" });
    expect(parseByteRange("bytes=-0", 16)).toEqual({ kind: "unsatisfiable" });
    expect(parseByteRange("bytes=bad-range", 16)).toEqual({ kind: "unsatisfiable" });
    expect(parseByteRange("bytes=0-0", 0)).toEqual({ kind: "unsatisfiable" });
  });
});

describe("/api/files/[...path] security & auth", () => {
  it("returns 401 when SITE_PASSWORD is set without valid session cookie", async () => {
    const prev = process.env.SITE_PASSWORD;
    process.env.SITE_PASSWORD = "files-secret";
    try {
      const res = await callFileGet(["textbooks", "pure-y1.pdf"]);
      expect(res.status).toBe(401);
      const unauthorizedHead = await callFileHead(["textbooks", "pure-y1.pdf"]);
      expect(unauthorizedHead.status).toBe(401);
      expect(await unauthorizedHead.text()).toBe("");

      const authorized = await callFileGet(["textbooks", "pure-y1.pdf"], {
        cookie: `${SESSION_COOKIE_NAME}=${createSessionToken()}`,
      });
      expect(authorized.status).toBe(200);
      expect(await authorized.text()).toBe(SAMPLE_CONTENT);
    } finally {
      if (prev === undefined) delete process.env.SITE_PASSWORD;
      else process.env.SITE_PASSWORD = prev;
    }
  });

  it("rejects traversal, unknown namespaces, symlinks, directories, and disallowed extensions with 403", async () => {
    expect((await callFileGet(["textbooks", "..", "secret.pdf"])).status).toBe(403);
    expect((await callFileGet(["textbooks", "%2e%2e", "secret.pdf"])).status).toBe(403);
    expect((await callFileGet(["textbooks", "..\\secret.pdf"])).status).toBe(403);
    expect((await callFileGet(["textbooks", "pure-y1.pdf%00.png"])).status).toBe(403);
    expect((await callFileGet(["prisma", "data", "dev.db"])).status).toBe(403);
    expect((await callFileGet(["textbooks", "escape-link.pdf"])).status).toBe(403);
    expect((await callFileGet(["textbooks", "linked-directory", "notes.pdf"])).status)
      .toBe(403);
    expect((await callFileGet(["textbooks", "xss.html"])).status).toBe(403);
    expect((await callFileGet(["resources", "pmt"])).status).toBe(403);
  });

  it("returns 400 on malformed percent encoding and 404 for missing files", async () => {
    expect((await callFileGet(["textbooks", "%ZZ.pdf"])).status).toBe(400);
    expect((await callFileGet(["textbooks", "missing.pdf"])).status).toBe(404);
  });
});

describe("/api/files/[...path] streaming & HTTP Range support", () => {
  it("streams full file from external TEXTBOOKS_DIR and STORAGE_DIR/resources", async () => {
    const res = await callFileGet(["textbooks", "pure-y1.pdf"]);
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("application/pdf");
    expect(res.headers.get("accept-ranges")).toBe("bytes");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(res.headers.get("cache-control")).toBe("private, no-cache");
    expect(res.headers.get("content-length")).toBe("16");
    expect(await res.text()).toBe(SAMPLE_CONTENT);

    const resourceRes = await callFileGet(["resources", "pmt", "notes.pdf"]);
    expect(resourceRes.status).toBe(200);
    expect(await resourceRes.text()).toBe("PDF-NOTES-DATA");
  });

  it("supports HEAD without body", async () => {
    const res = await callFileHead(["textbooks", "pure-y1.pdf"], { range: "bytes=0-4" });
    expect(res.status).toBe(200);
    expect(res.headers.get("content-length")).toBe("16");
    expect(await res.text()).toBe("");
  });

  it("serves encoded filenames from Next.js decoded route params", async () => {
    const request = new NextRequest("http://localhost:3000/api/files/textbooks/100%25%20complete.pdf");
    const res = await fileGet(request, {
      params: Promise.resolve({ path: ["textbooks", "100% complete.pdf"] }),
    });
    expect(res.status).toBe(200);
    expect(await res.text()).toBe(SAMPLE_CONTENT);
  });

  it("serves 206 Partial Content for valid Range headers and 416 for unsatisfiable ranges", async () => {
    const r1 = await callFileGet(["textbooks", "pure-y1.pdf"], { range: "bytes=0-4" });
    expect(r1.status).toBe(206);
    expect(r1.headers.get("content-range")).toBe("bytes 0-4/16");
    expect(r1.headers.get("content-length")).toBe("5");
    expect(await r1.text()).toBe("01234");

    const r2 = await callFileGet(["textbooks", "pure-y1.pdf"], { range: "bytes=10-" });
    expect(r2.status).toBe(206);
    expect(r2.headers.get("content-range")).toBe("bytes 10-15/16");
    expect(await r2.text()).toBe("ABCDEF");

    const r3 = await callFileGet(["textbooks", "pure-y1.pdf"], { range: "bytes=-4" });
    expect(r3.status).toBe(206);
    expect(r3.headers.get("content-range")).toBe("bytes 12-15/16");
    expect(await r3.text()).toBe("CDEF");

    const r416 = await callFileGet(["textbooks", "pure-y1.pdf"], { range: "bytes=999-1000" });
    expect(r416.status).toBe(416);
    expect(r416.headers.get("content-range")).toBe("bytes */16");

    const emptyRes = await callFileGet(["textbooks", "empty.pdf"]);
    expect(emptyRes.status).toBe(200);
    expect(emptyRes.headers.get("content-length")).toBe("0");
    expect(await emptyRes.text()).toBe("");

    const emptyRangeRes = await callFileGet(["textbooks", "empty.pdf"], { range: "bytes=0-0" });
    expect(emptyRangeRes.status).toBe(416);
    expect(emptyRangeRes.headers.get("content-range")).toBe("bytes */0");
  });
});
