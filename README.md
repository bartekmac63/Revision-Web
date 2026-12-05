# A-Level Maths Revision Hub

Practise AQA and Edexcel maths by topic and difficulty, check worked answers, and track mastery in a private, self-hosted workspace.

## Local setup

If you already have a `.env` file, keep it and retain its `DATABASE_URL` to continue using your existing database.

```sh
npm ci
cp -n .env.example .env
npx prisma db push
npx prisma db seed
npm run dev -- --hostname 127.0.0.1
```

Open [localhost:3000](http://localhost:3000). Choose a board and topic to open original publisher PDFs and their available answers. Open practice and select **Starter** for short exercises by method, or choose an exam difficulty to browse the question bank. The seed provides 48 topics and 24 initial bank questions. You can rerun it while keeping existing progress.

## Textbook vault

Open **Textbooks** from the dashboard or visit `/vault`. The vault lists PDFs in `storage/textbooks/` by default. To open PDFs directly from your Desktop folder, set `TEXTBOOKS_DIR` in the ignored `.env` file to the folder's absolute path and restart the app. Use the vault controls to open a book or read two PDFs side by side.

Set `SITE_PASSWORD` in `.env` before opening private textbooks on a network. For local-only access, start the app with `npm run dev -- --hostname 127.0.0.1`.

The file routes serve textbooks and resources at `/api/files/textbooks/<path>` and `/api/files/resources/<path>`, respectively.

Run `npm run check` for TypeScript, ESLint, Vitest, and the production build.

## Comprehensive banks

The planned generator uses the selected original worksheets and their page references to build a Section A, B1 and B2 bank with partially worked solutions. The generation brief and delivery milestones are in [prompt.md](prompt.md) and [implementation_plan.md](implementation_plan.md).
