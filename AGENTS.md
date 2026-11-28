# All-in-One A-Level Maths Revision Hub
A private, self-hosted Next.js (App Router) revision platform combining a MathsGenie-style topic matrix, split-screen PDF textbook/mark-scheme viewer, respectful resource indexer, and hybrid worksheet generator powered by KaTeX and Google Gemini.

## Commands
- Dev server: `npm run dev`
- Check everything: `npm run check` (`npx tsc --noEmit && npm run lint && npm test && npm run build`; must pass before "done")
- Run one test: `npx vitest run <path/to/test>`
- Sync & seed DB: `npx prisma db push && npx prisma db seed`
- Ingest local PDFs: `npm run ingest:local -- ./path/to/pdfs`
- Docker smoke test: `docker compose up -d --build`

## Conventions
- **Stack & Structure**: Next.js App Router (`src/app`), TypeScript, Tailwind CSS, SQLite + Prisma (`prisma/schema.prisma`), KaTeX (`remark-math` + `rehype-katex`), `@google/genai`.
- **Security & Path Safety**: Gate all routes and `/api/files/*` behind `src/middleware.ts` (`SITE_PASSWORD`). Strictly resolve `/api/files/[...path]` inside `./storage/` and reject traversal (`..`) with `403`.
- **AI & LaTeX Integrity**: `/api/questions/generate` must enforce structured JSON schemas (`promptLatex`, `marks`, `markSchemeLatex` with `M1/A1/B1` steps, `hints`) so KaTeX never breaks; prevent print page-breaks inside equations on `/worksheets/[id]/print`.
- **Scraping Ethics**: Scrapers in `scripts/ingest/` must obey `robots.txt`, rate-limit requests, never bypass auth/paywalls, and record source attribution shown in the UI footer.
- **Portability**: Keep `output: 'standalone'` in `next.config` and avoid native dependencies incompatible with multi-arch `node:20-alpine` (ARM64 Oracle Free Tier & AMD64).

## Workflow
- Plan before any multi-file change. Keep commits small and atomic.
- Write the test first for new API routes, ingestion adapters, and security/validation logic.
- When building or implementing features, read `.agents/agents/` and define/use those roles via `define_subagent` / `invoke_subagent`: `planner` (thinking high / `pro`), `implementer` (medium / `inherit`), and `reviewer` (high / `pro`).

## Definition of done
- `npm run check` (`tsc --noEmit`, `npm run lint`, `npm test`, and `npm run build`) is green.
- No leftover `TODO`s or hardcoded secrets (`GEMINI_API_KEY`, `SITE_PASSWORD` in `.env.example` only).
- Diff reviewed against the implementation plan.