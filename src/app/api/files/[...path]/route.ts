import { Readable } from "node:stream";
import type { NextRequest } from "next/server";
import { requireApiAuth } from "@/lib/auth";
import { openPdf, parseByteRange } from "@/lib/files";

type RouteContext = { params: Promise<{ path: string[] }> };

async function servePdf(request: NextRequest, context: RouteContext, headOnly: boolean) {
  const unauthorized = requireApiAuth(request);
  if (unauthorized) {
    return headOnly
      ? new Response(null, { status: unauthorized.status, headers: unauthorized.headers })
      : unauthorized;
  }

  const { path: params } = await context.params;
  const raw = request.nextUrl.pathname.replace(/\/$/, "").split("/").slice(3);
  let segments: string[];
  try {
    // Decode the URL's raw segments once. Next.js route params are already decoded.
    segments = raw.map((segment) => decodeURIComponent(segment));
  } catch {
    return new Response(null, { status: 400 });
  }
  if (
    segments.length !== params.length ||
    !segments.every((segment, index) => params[index] === segment || params[index] === raw[index])
  ) {
    return new Response(null, { status: 403 });
  }

  const pdf = await openPdf(segments);
  if (pdf.status !== 200) return new Response(null, { status: pdf.status });

  const { handle, size } = pdf;
  let streaming = false;
  try {
    const headers = new Headers({
      "Accept-Ranges": "bytes",
      "Cache-Control": "private, no-cache",
      "Content-Type": "application/pdf",
      "X-Content-Type-Options": "nosniff",
    });
    const range = parseByteRange(
      headOnly || request.headers.has("If-Range") ? null : request.headers.get("Range"),
      size,
    );
    if (range.kind === "unsatisfiable") {
      headers.set("Content-Range", `bytes */${size}`);
      return new Response(null, { status: 416, headers });
    }

    const partial = range.kind === "single";
    const start = partial ? range.start : 0;
    const end = partial ? range.end : size - 1;
    if (partial) headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    headers.set("Content-Length", String(end - start + 1));

    if (headOnly || size === 0) return new Response(null, { status: 200, headers });

    const stream = handle.createReadStream({ start, end });
    const body = Readable.toWeb(stream, {
      strategy: { size: (chunk: Uint8Array) => chunk.byteLength },
    }) as ReadableStream<Uint8Array>;
    const response = new Response(body, { status: partial ? 206 : 200, headers });
    streaming = true;
    return response;
  } finally {
    if (!streaming) await handle.close();
  }
}

export function GET(request: NextRequest, context: RouteContext) {
  return servePdf(request, context, false);
}

export function HEAD(request: NextRequest, context: RouteContext) {
  return servePdf(request, context, true);
}
