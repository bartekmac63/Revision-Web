# Implementation Plan: All-in-One A-Level Maths Revision Hub

## Goal Description
Build a private, fast, all-in-one A-Level Maths revision web application combining the clean topic-matrix layout of **old MathsGenie**, the structured past-paper/topic-pack organization of **PMT** and **alevelmathsrevision.com**, personal **textbook hosting & chapter mapping**, and a **hybrid worksheet generator** (topic-filtered printable PDF builder + Google Gemini AI custom question generator).

The application will be built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **SQLite + Prisma** (zero-config local persistence, easily swappable to Postgres), **KaTeX** for crisp mathematical typesetting, and **Google GenAI SDK (`@google/genai`)** for AI-generated exam-style questions and mark schemes.

---

## User Review Required

> [!IMPORTANT]
> **Private Access & Copyright Boundaries**
> - Because this site hosts your personal paid textbook PDFs and downloaded revision packs, it should run **locally** or behind a **private authentication gate** (e.g., single-user password/session auth via Next.js middleware) rather than being deployed as an open public mirror.
> - The resource ingestion script will include a configurable **source attribution & disclaimer** banner and will only fetch publicly accessible index/PDF URLs respectfully (rate-limited, respecting `robots.txt`, and never bypassing CAPTCHAs, logins, or paywalls).

> [!NOTE]
> **Exam Board Scope**
> - **Primary Curriculum & Topic Matrix**: **AQA A-Level Maths (7357)** (Pure, Statistics, Mechanics).
> - **Practice Questions & Resource Vault**: Includes both **AQA (7357)** and **Edexcel (9MA0)** question banks and resources, with a board filter (or "All Boards" mode) in the Worksheet Generator. The schema also remains extensible for OCR A, OCR MEI, and Further Maths.

> [!NOTE]
> **Environment, Hosting & API Keys**
> - **Project Location**: `C:\Coding_Projects\Revision-Web`
> - **Deployment**: Containerized with **Docker & Docker Compose** (multi-arch `node:20-alpine`, `output: 'standalone'`) using persistent volumes for SQLite and `/storage` so you can run locally now and migrate cleanly to an **Oracle Cloud Always Free** VM (ARM64 Ampere or AMD64) later.
> - **Private Auth**: Because it will eventually be hosted on an Oracle VM, `SITE_PASSWORD` will gate all pages and `/api/files/*` routes.
> - **Google AI API**: Requires a `GEMINI_API_KEY` in `.env` / `.env.local` for the AI custom practice question generator.

---

## Architecture Overview

```mermaid
flowchart TB
    UI["Next.js App Router UI (Tailwind + KaTeX)"]
    Auth["Private Auth Middleware (Optional Local / Password Gate)"]
    API["Next.js Route Handlers (/api/*)"]
    DB[("SQLite + Prisma ORM")]
    FS[("Local File Storage: /storage/textbooks & /storage/resources")]
    Ingest["CLI Resource Indexer & PDF Importer (scripts/ingest)"]
    Gemini["Google Gemini API (@google/genai)"]
    Print["Print-to-PDF Engine (KaTeX Print Route / Playwright)"]

    UI --> Auth --> API
    API --> DB
    API --> FS
    API --> Gemini
    UI --> Print
    Ingest --> DB
    Ingest --> FS
```

---

## Proposed Changes

### 1. Project Foundation & Database Schema

Initialize a Next.js (App Router, TypeScript, Tailwind CSS) project at `C:\Coding_Projects\Revision-Web` with Prisma + SQLite.

#### [NEW] [package.json](file:///C:/Coding_Projects/Revision-Web/package.json)
Core dependencies:
- `next`, `react`, `react-dom`, `typescript`, `tailwindcss`
- `@prisma/client`, `prisma` (SQLite)
- `katex`, `rehype-katex`, `remark-math`, `react-markdown` (for rendering revision notes & AI-generated questions/mark schemes)
- `@google/genai` (Google AI Studio / Gemini API)
- `lucide-react` (icons)
- `cheerio` (for parsing public resource index pages in the CLI ingestion tool)

#### [NEW] [prisma/schema.prisma](file:///C:/Coding_Projects/Revision-Web/prisma/schema.prisma)
Core relational models:
- `ExamBoard`: `id`, `code` (`EDEXCEL`, `AQA`, `OCR_A`, `OCR_MEI`), `name`
- `Topic`: `id`, `examBoardId`, `module` (`PURE`, `STATS`, `MECHANICS`, `FURTHER`), `year` (`AS`, `A2`), `orderIndex`, `slug`, `title`, `difficulty` (`FOUNDATION`, `INTERMEDIATE`, `CHALLENGE`), `notesMarkdown`
- `TopicProgress`: `topicId`, `status` (`NOT_STARTED`, `STRUGGLING`, `CONFIDENT`, `MASTERED`), `lastRevisedAt`, `notes`
- `Resource`: `id`, `topicId`, `title`, `type` (`VIDEO`, `NOTES_PDF`, `EXAM_QUESTIONS_PDF`, `MARK_SCHEME_PDF`, `SOLUTION_BANK`, `PAST_PAPER`), `sourceName` (`PMT`, `MathsGenie`, `ALevelMathsRevision`, `Local`), `localFilePath`, `externalUrl`, `year`
- `Textbook`: `id`, `title`, `examBoardId`, `module`, `filePath`, `coverColor`
- `TextbookChapter`: `id`, `textbookId`, `topicId`, `chapterNumber`, `title`, `startPage`, `endPage`
- `Question`: `id`, `topicId`, `difficulty` (`1`–`5` / Grade `E`–`A*`), `marks`, `promptLatex`, `markSchemeLatex`, `hintsJson`, `source` (`BANK`, `AI_GEMINI`), `isFlagged`
- `Worksheet`: `id`, `title`, `createdAt`, `configJson`, `questionIdsJson`

---

### 2. Old MathsGenie-Style Topic Matrix & Learning Hub

A high-density, zero-clutter hub where every A-Level Maths topic is one click away from notes, videos, exam packs, textbook chapters, and progress tracking.

#### [NEW] [src/app/page.tsx](file:///C:/Coding_Projects/Revision-Web/src/app/page.tsx)
- **Top Bar**: Exam board selector, search bar (Cmd+K style quick jump to any topic/formula), overall mastery progress bar, and quick links (`Topics`, `Past Papers`, `Textbooks`, `Worksheet Builder`, `Formula Booklet`).
- **Module Tabs**: `Pure Year 1`, `Pure Year 2`, `Statistics`, `Mechanics` (plus `Flagged / Mistakes` filter).
- **Topic Matrix Table** (inspired by classic MathsGenie):
  - Columns: `Topic` | `Notes` | `Video` | `Exam Qs` | `Mark Scheme` | `Textbook` | `Mastery`
  - Clicking `Mastery` cycles `Not Started -> Struggling -> Confident -> Mastered` with optimistic UI updates.

#### [NEW] [src/app/topics/[slug]/page.tsx](file:///C:/Coding_Projects/Revision-Web/src/app/topics/[slug]/page.tsx)
- Dedicated topic study page featuring:
  - **Interactive Revision Notes** (Markdown + KaTeX formulas + worked examples).
  - **Linked Resources** (all scraped/imported PDFs & videos for this topic).
  - **Linked Textbook Chapters** (one-click open in the Split-Screen PDF Viewer at the exact `startPage`).
  - **"Practice This Topic"** button that launches a pre-filtered worksheet or AI question set for that topic.

---

### 3. Split-Screen PDF Viewer & Personal Textbook Vault

Solves the biggest annoyance in A-Level Maths revision: constantly alt-tabbing between a question paper/textbook and its mark scheme.

#### [NEW] [src/app/api/files/[...path]/route.ts](file:///C:/Coding_Projects/Revision-Web/src/app/api/files/[...path]/route.ts)
- Secure local file streaming route serving PDFs from `./storage/textbooks` and `./storage/resources` with HTTP `Range` support (so large textbook PDFs load and jump to `#page=N` instantaneously).
- Protected by private session middleware if deployed remotely.

#### [NEW] [src/app/vault/page.tsx](file:///C:/Coding_Projects/Revision-Web/src/app/vault/page.tsx) & [src/components/SplitPdfViewer.tsx](file:///C:/Coding_Projects/Revision-Web/src/components/SplitPdfViewer.tsx)
- **Textbook Uploader & Chapter Mapper**: Upload your PDFs, assign them to a module/board, and map chapters to topics with `startPage` / `endPage`.
- **Split-Screen Viewer**:
  - Left pane: Question Paper / Textbook PDF (with page jump support `#page=42`).
  - Right pane: Toggleable between **Mark Scheme PDF**, **Solution Bank**, or an **Interactive Formula Sheet / Scratchpad**.
  - Resizable divider + swap panes button.

---

### 4. Respectful Resource Scraper & Local Indexer

A CLI pipeline to gather, organize, and deduplicate public revision links and downloadable PDFs into your local vault.

#### [NEW] [scripts/ingest/index.ts](file:///C:/Coding_Projects/Revision-Web/scripts/ingest/index.ts)
- Modular adapters (`adapters/pmt.ts`, `adapters/mathsgenie.ts`, `adapters/alevelmathsrevision.ts`) that:
  1. Fetch public index pages respectfully (rate-limited, `User-Agent` identified, `robots.txt` checked).
  2. Extract topic names, PDF links (Question Papers, Mark Schemes, Notes), and video links.
  3. Match extracted topics to your canonical `Topic` table using fuzzy/keyword matching.
  4. Optionally download PDFs to `./storage/resources/<source>/<topic>/` for offline/fast local access, storing attribution metadata and displaying a source disclaimer in the UI.
- Also supports a **Local Folder Importer** (`npm run ingest:local -- ./path/to/pdfs`) to bulk-import any PDFs you already downloaded.

---

### 5. Hybrid Worksheet Generator (Topic Filter + PDF Builder + Google Gemini AI)

Combines deterministic exam-style question compilation with infinite AI-generated practice.

#### [NEW] [src/app/worksheets/page.tsx](file:///C:/Coding_Projects/Revision-Web/src/app/worksheets/page.tsx)
Two-tab or unified builder:
1. **Filter & Compile Mode**:
   - Multi-select **Topics** (e.g., *Integration by Parts*, *Normal Distribution*, *Moments*).
   - Filter by **Exam Board** (`AQA 7357`, `Edexcel 9MA0`, or `Both`), **Module** (Pure/Stats/Mech), **Difficulty** (`E/D`, `C/B`, `A/A*`), **Question Count**, and **"Flagged Mistakes Only"**.
   - Live preview of selected questions rendered in KaTeX.
2. **AI Custom Question Generator (`Google Gemini API`)**:
   - Select Topic(s), Difficulty, Marks target (e.g. 4–8 marks), and optional focus (e.g., *"Include a 'hence or otherwise' proof part"*).
   - Calls `/api/questions/generate` using `@google/genai` with structured JSON output (`promptLatex`, `marks`, `markSchemeLatex` with `M1/A1/B1` breakdown, and `hints`).
   - Generated questions can be saved directly to your `Question` bank and added to any worksheet.

#### [NEW] [src/app/api/questions/generate/route.ts](file:///C:/Coding_Projects/Revision-Web/src/app/api/questions/generate/route.ts)
- Server-side Google Gemini API integration with strict LaTeX formatting instructions and JSON schema validation so KaTeX never breaks.

#### [NEW] [src/app/worksheets/[id]/print/page.tsx](file:///C:/Coding_Projects/Revision-Web/src/app/worksheets/[id]/print/page.tsx)
- Dedicated **Print & PDF Export** view with clean `@media print` styling:
  - Header with title, date, total marks, and time allowance (`~1.2 mins per mark`).
  - Properly spaced questions (optionally with lined/grid workspace).
  - Page-break-separated **Mark Scheme** at the end (or toggleable to print Worksheet-only vs. Mark Scheme-only).

---

### 6. Private Access, Docker & Oracle Free Tier Readiness

#### [NEW] [src/middleware.ts](file:///C:/Coding_Projects/Revision-Web/src/middleware.ts)
- Password protection (`SITE_PASSWORD` env var): if set, requires a simple login cookie before accessing any page or `/api/files/*` route—keeping your personal textbooks private when hosted on your Oracle Free Tier server.
- Footer disclaimer component attributing external resources to their original creators.

#### [NEW] [Dockerfile](file:///C:/Coding_Projects/Revision-Web/Dockerfile) & [docker-compose.yml](file:///C:/Coding_Projects/Revision-Web/docker-compose.yml)
- **Multi-stage Next.js `standalone` Dockerfile** (`node:20-alpine`, multi-arch compatible with both local x86_64 and Oracle Cloud Always Free ARM64 Ampere A1 VMs).
- **`docker-compose.yml`** with `restart: unless-stopped` and persistent volumes for:
  - `db_data` (`/app/prisma/data` for the SQLite database)
  - `storage_data` (`/app/storage` for uploaded textbooks & downloaded PDFs)
- Includes an optional **Caddy** reverse-proxy profile for automatic HTTPS when migrating to Oracle Cloud, plus a `.env.example` template.

---

## Verification Plan

### Automated Tests
1. **Type-check & Build**:
   ```bash
   npm run build
   npx tsc --noEmit
   ```
2. **Database & Seed Verification**:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```
   Verify all Pure/Stats/Mechanics topics and sample questions seed cleanly.
3. **API & Generator Smoke Tests** (Vitest):
   - Test `/api/topics` filtering by module/year.
   - Test `/api/worksheets` creation & retrieval.
   - Test `/api/questions/generate` with a mocked `@google/genai` response to verify JSON schema parsing and LaTeX sanitization.
   - Test `/api/files/[...path]` path-traversal protection (ensuring `../` requests are rejected with `403`).

4. **Docker Container Smoke Test** (if Docker Desktop is running):
   ```bash
   docker compose up -d --build
   ```
   Verify the containerized app starts cleanly, serves `/`, and persists SQLite data across container restarts.

### Manual Verification
1. **Topic Matrix & Progress**: Open `/`, switch between Pure/Stats/Mechanics tabs, toggle a topic's mastery status, refresh, and verify persistence.
2. **Textbook Upload & Split-Screen Viewer**: Upload a sample PDF in `/vault`, map a chapter to a topic with a page number, click the topic's `Textbook` link, and verify the Split-Screen PDF Viewer opens directly to that page alongside a mark scheme.
3. **Worksheet & Print Export**: Build a multi-topic worksheet, generate 2 custom AI questions via Gemini, open `/worksheets/[id]/print`, and verify KaTeX equations render cleanly in Print-to-PDF preview without clipped formulas.
