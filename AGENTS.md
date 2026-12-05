# All-in-One A-Level Maths Revision Hub

Private, self-hosted A-Level Maths revision platform. Prioritise board → topic → original sheets and answers → Starter → harder questions → check working → next topic. Use `prompt.md` for source-audited bank generation and retain the original sheets alongside generated banks. Product scope includes a topic matrix, split-screen PDF viewer, resource indexer, and worksheets powered by KaTeX and Google Gemini.

## Repository map

- `src/app/` holds Next.js App Router pages, layouts, and route handlers. `src/components/` holds shared UI. React 19 and Tailwind CSS 4 provide the UI stack.
- `src/proxy.ts` handles the site access gate. `src/lib/` holds shared server logic and configuration. Strict TypeScript maps `@/*` to `src/*`.
- `prisma/schema.prisma` defines the SQLite schema. `prisma/seed.ts` is the seed entry point. `prisma/curriculum-data.ts` contains curriculum seed data.
- `src/lib/__tests__/` holds Vitest suites. `vitest.config.ts` uses the Node environment, explicit Vitest imports, and the `@/` alias. ESLint checks `src` and `prisma`.
- `implementation_plan.md` describes planned features. Check source files and `package.json` for what the current branch provides.

## Commands

- Start dev server with `npm run dev`.
- Run the full gate with `npm run check`. It runs TypeScript, ESLint, Vitest, and the Next.js production build in order.
- Run one test file with `npm test -- <path/to/test>`.
- Sync and seed a local database with `npx prisma db push && npx prisma db seed`.
- Once their entry points are available, ingest PDFs with `npm run ingest:local -- ./path/to/pdfs` and smoke-test Docker with `docker compose up -d --build`.

## Conventions
- **Stack & Structure**: Next.js App Router (`src/app`), TypeScript, Tailwind CSS, SQLite + Prisma (`prisma/schema.prisma`), KaTeX (`remark-math` + `rehype-katex`), `@google/genai`.
- **Security & Path Safety**: Gate all routes and `/api/files/*` behind `src/proxy.ts` (`SITE_PASSWORD`). Strictly resolve `/api/files/[...path]` inside `./storage/` and reject traversal (`..`) with `403`.
- **AI & LaTeX Integrity**: `/api/questions/generate` must enforce structured JSON schemas (`promptLatex`, `marks`, `markSchemeLatex` with `M1/A1/B1` steps, `hints`) so KaTeX never breaks; prevent print page-breaks inside equations on `/worksheets/[id]/print`.
- **Scraping Ethics**: Scrapers in `scripts/ingest/` must obey `robots.txt`, rate-limit requests, never bypass auth/paywalls, and record source attribution shown in the UI footer.
- **Portability**: Keep `output: 'standalone'` in `next.config` and avoid native dependencies incompatible with multi-arch `node:20-alpine` (ARM64 Oracle Free Tier & AMD64).

## Workflow
- Plan before any multi-file change. Keep commits small and atomic.
- Write the test first for new API routes, ingestion adapters, and security/validation logic.
- For feature work in Codex, delegate planning to `planner`, implementation to `implementer`, and diff review to `reviewer`. Use Astra low for routine implementation and Astra medium for complex implementation, planning, review, and failure diagnosis. Codex role definitions and model settings live in `.codex/agents/`.
- Use `test-triage` when a failing check needs independent baseline diagnosis.
- Use the repository skills in `.agents/skills/` for planning, verification, code review, and commits.
- Use `revision-app-router` for App Router and UI work. Use `revision-prisma` for schema, curriculum, seeding, and database tests.
- For UI changes, use `apple-design` and apply the Apple Human Interface Guidelines for accessibility, layout, typography, and feedback to the web interface.
- Apply caveman style to chat only when requested. Write repository files in clear, standard prose.

## Definition of done
- `npm run check` (`tsc --noEmit`, `npm run lint`, `npm test`, and `npm run build`) is green.
- No leftover `TODO`s or hardcoded secrets (`GEMINI_API_KEY`, `SITE_PASSWORD` in `.env.example` only).
- Diff reviewed against the implementation plan.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
