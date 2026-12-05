# Implementation Plan: All-in-One A-Level Maths Revision Hub

## Goal Description
Build around the student's revision session. Choose A-Level Maths, AQA, a curriculum year and a topic. Open the original publisher sheets and their answers, practise every standard method, attempt harder combinations, check working and continue to the next topic. Keep textbooks within reach.

## Milestone checkpoints

1. **Original topic shelves and guided study.** Catalogue the multiple sheets on each publisher topic page. Start with AQA Coordinate Geometry. Preserve each sheet's source title, year or specification and answer format. Retain the other publisher sources. Make originals, Starter methods, harder practice and answer checks accessible on mobile and desktop.
2. **Source inventory and question-level index.** Reconcile the list of sheets against the publisher pages for each topic. Record retrieval status, question parts, diagrams, method tags, curriculum and exam years, inferred difficulty and exact source pages. Distinguish missing or restricted material from verified coverage.
3. **Generate the comprehensive bank.** Assemble the selected source files, submit them with the repository's [generation brief](prompt.md), validate source-page references and mathematical coverage, and compile the LaTeX in an isolated worker. Cache by source versions and prompt version. Record failures and support retries. Expose a downloadable bank only after validation. Offer it alongside original sheets. Generic custom question generation is a separate optional tool.
4. **Study from the verified bank.** Present Section A, exactly three B1 and two B2 questions per topic, the partially completed mark scheme and coverage audit both online and in one downloadable PDF. Preserve the student's place when checking a solution or advancing to another topic.

Verify each milestone and pause for a progress update before starting the next.

---

## User Review Required

> [!IMPORTANT]
> **Private Access & Copyright Boundaries**
> - Because this site hosts your personal paid textbook PDFs and downloaded revision packs, it should run **locally** or behind a **private authentication gate** (e.g., single-user password/session auth via Next.js middleware) rather than being deployed as an open public mirror.
> - The resource ingestion script will include a configurable **source attribution & disclaimer** banner and will only fetch publicly accessible index/PDF URLs respectfully (rate-limited, respecting `robots.txt`, and never bypassing CAPTCHAs, logins, or paywalls).

> [!NOTE]
> **Exam Board Scope**
> - **Primary Curriculum & Topic Matrix**: **AQA A-Level Maths (7357)** (Pure, Statistics, Mechanics).
> - **Practice Questions & Resource Vault**: Cover AQA, Pearson Edexcel, OCR A, and OCR B (MEI) wherever the source archives contain A-Level Maths questions. Keep AS and legacy specifications identifiable and map their questions to the current curriculum where applicable. Give the Worksheet Generator a board filter and an all-boards option.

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
- `katex`, `rehype-katex`, `remark-math`, `react-markdown` (for rendering question prompts, hints and worked solutions)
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

### 2. Topic Matrix & Question Practice

The board and topic browser opens original publisher sheets first. Keep mastery and textbooks accessible throughout a study session.

#### [NEW] [src/app/page.tsx](file:///C:/Coding_Projects/Revision-Web/src/app/page.tsx)
- **Top Bar**: Exam board selector, search bar (Cmd+K style quick jump to any topic/formula), overall mastery progress bar, and quick links (`Topics`, `Past Papers`, `Textbooks`, `Worksheet Builder`, `Formula Booklet`).
- **Module Tabs**: `Pure Year 1`, `Pure Year 2`, `Statistics`, `Mechanics` (plus `Flagged / Mistakes` filter).
- **Topic Matrix Table**: Topic, board, module, and mastery.
- **Mastery**: Cycle Not started, Struggling, Confident, and Mastered.

#### [NEW] [src/app/topics/[slug]/page.tsx](file:///C:/Coding_Projects/Revision-Web/src/app/topics/[slug]/page.tsx)
- **Original sheets** group publisher worksheets by topic. Distinguish separate answers, embedded schemes and papers covering several topics. Follow the originals with Starter, harder practice, answer checking and navigation to the next topic on the same board.
- **Starter** groups original questions by method. Exponentials and Logarithms includes changing forms, solving equations, and linearising exponential and power graphs.
- **Exam practice** shows KaTeX questions and reveals hints and mark schemes on request. Keep relevant question packs and linked textbook chapters accessible.
- Use Apple Human Interface Guidelines for web accessibility, layout, typography, and feedback. Keep controls familiar and legible at compact and wide widths, with clear keyboard focus and system appearance support.

---

### 3. Split-Screen PDF Viewer & Personal Textbook Vault

Solves the biggest annoyance in A-Level Maths revision: constantly alt-tabbing between a question paper/textbook and its mark scheme.

#### [NEW] [src/app/api/files/[...path]/route.ts](file:///C:/Coding_Projects/Revision-Web/src/app/api/files/[...path]/route.ts)
- Secure local file streaming route serving PDFs from `./storage/textbooks` and `./storage/resources` with HTTP `Range` support (so large textbook PDFs load and jump to `#page=N` instantaneously).
- Protected by private session middleware if deployed remotely.

#### [NEW] [src/app/vault/page.tsx](file:///C:/Coding_Projects/Revision-Web/src/app/vault/page.tsx) & [src/components/SplitPdfViewer.tsx](file:///C:/Coding_Projects/Revision-Web/src/components/SplitPdfViewer.tsx)
- **Desktop textbook library**: List PDFs in the configured `TEXTBOOKS_DIR`, including the local Desktop `Revision_Textbooks` folder. Open them in the authenticated vault through the existing range-enabled file route. Store relative paths and leave the source PDFs in place. Use a read-only mount if running in a container.
- **Textbook Uploader & Chapter Mapper**: Upload your PDFs, assign them to a module/board, and map chapters to topics with `startPage` / `endPage`.
- **Split-Screen Viewer**:
  - Left pane: Question Paper / Textbook PDF (with page jump support `#page=42`).
  - Right pane: Toggleable between **Mark Scheme PDF**, **Solution Bank**, or an **Interactive Formula Sheet / Scratchpad**.
  - Resizable divider + swap panes button.

---

### 4. Respectful Resource Scraper & Local Indexer

Build a question-level catalogue covering every discoverable A-Level Maths question in the following public indexes and released past-paper archives. Include question packs and individual questions from full papers, with a source record and mark scheme or worked solution when available.

- **PMT**: Include board-specific topic packs, legacy topic packs, and available paper indexes. Use the current [AQA topic directory](https://www.physicsandmathstutor.com/maths-revision/a-level-aqa/) as the AQA inventory. [Legacy A-Level Maths questions by topic](https://www.physicsandmathstutor.com/a-level-maths/past-paper-questions-by-topic/) · [Past papers](https://www.physicsandmathstutor.com/a-level-maths-papers/)
- **Official past papers**: Inventory each released specification, exam series, and paper from the board archive. Pair papers with official mark schemes first. [AQA](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/assessment-resources) · [Pearson Edexcel](https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/mathematics-2017.coursematerials.html) · [OCR A](https://www.ocr.org.uk/qualifications/as-a-level-gce/mathematics-a-h230-h240-from-2017/assessment/) · [OCR B (MEI)](https://www.ocr.org.uk/qualifications/as-a-level-gce/mathematics-b-mei-h630-h640-from-2017/assessment/)
- **Old Maths Genie**: Index both the classic topic packs and the archived topic packs for the newer specification. Keep their specification labels distinct when mapping older modules to the current curriculum. [Legacy topic index](https://old.mathsgenie.co.uk/alevel.php) · [Archived topic index](https://www.old.mathsgenie.co.uk/newalevel2.php)
- **ALevelMathsRevision.com**: Include categorized question sheets, available solutions, and full-paper listings. [Questions by topic](https://alevelmathsrevision.com/maths-categorised-exam-questions/) · [Past papers](https://alevelmathsrevision.com/past-papers/)

#### Ingestion and question extraction

1. Add source-specific adapters under `scripts/ingest/` and test them against saved fixtures. Enumerate the available indexes, track cursors, check `robots.txt` and source terms, identify the crawler, rate-limit requests, and honor retry headers. Use direct source links for material that can be linked. Download or extract question content for local use where permitted, including from authorized local imports via `npm run ingest:local -- ./path/to/pdfs`.
2. Record the source page, document URL, origin board and specification when known, paper code, calendar year, exam series, question and part numbers, marks, and original PDF page references. Pair questions and mark schemes by stable paper and question identifiers where available. Preserve diagrams, tables, and mathematical layout through page references and permitted excerpts.
3. Split full papers and topic packs into individual questions and tag questions or parts with one or more canonical topics. Track **curriculum year** (Year 1/AS, Year 2/A2, or both) separately from **exam year** and series. Keep legacy specification labels and mark unknown or low-confidence tags for review. Expose both year filters alongside topic, board, source, and paper.
4. Deduplicate across sources using board, specification, series, paper code, and question number when known. Preserve distinct variants and every source attribution. Use document fingerprints and reviewed matches for packs with incomplete provenance. Make repeat imports safe.
5. Publish a coverage report by source, specification, series, and paper. Reconcile it against index records and paper question counts. Report missing or blocked documents, question-boundary errors, unmatched mark schemes, and unclassified questions explicitly. Mark coverage complete only for reconciled sets. Surface attributed question links in topic pages and make eligible questions available to the worksheet builder.

---

### 5. Hybrid Worksheet Generator (Topic Filter + PDF Builder + Google Gemini AI)

The primary export uses the source-audited workflow in [prompt.md](prompt.md). Keep source IDs, page and question references, answer status and coverage evidence with each generated bank. Validate the automatic contents, diagrams and question-to-solution alignment before exposing a download. The optional builder below supports shorter custom practice sessions.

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
   - Test source adapter pagination, question and mark-scheme matching, multi-topic mapping, both year filters, deduplication, repeat imports, and coverage gap reporting against fixtures.

4. **Docker Container Smoke Test** (if Docker Desktop is running):
   ```bash
   docker compose up -d --build
   ```
   Verify the containerized app starts cleanly, serves `/`, and persists SQLite data across container restarts.

### Manual Verification
1. **Topic Matrix & Progress**: Open `/`, switch between Pure/Stats/Mechanics tabs, toggle a topic's mastery status, refresh, and verify persistence.
2. **Textbook Upload & Split-Screen Viewer**: Upload a sample PDF in `/vault`, map a chapter to a topic with a page number, click the topic's `Textbook` link, and verify the Split-Screen PDF Viewer opens directly to that page alongside a mark scheme.
3. **Worksheet & Print Export**: Build a multi-topic worksheet, generate 2 custom AI questions via Gemini, open `/worksheets/[id]/print`, and verify KaTeX equations render cleanly in Print-to-PDF preview without clipped formulas.
