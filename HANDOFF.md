# Revision Web handoff

Development is paused at the AQA original worksheet and guided study milestone. Resume feature work when the owner asks.

## Current experience

Choose A-Level Maths, select AQA and open Coordinate Geometry. The original PDF shelf contains the exam pack with embedded answers, six Year 1 Solomon worksheets and their answer keys, and a Year 2 circles extension. Use Starter, Harder practice and Check answers to study, then advance to the next topic on the same board. The textbook vault opens locally configured PDFs.

The catalogue has 172 AQA PMT entries across 24 topics. The milestone audit checked 305 distinct linked PDF URLs. These counts describe the linked files and topic assignments. Individual source questions have yet to be indexed. The existing harder-practice bank contains 24 seed questions across 48 board topics, so some topics show an empty state.

## Run and verify

Follow the [local setup](README.md#local-setup) to install dependencies, configure a local environment and seed SQLite. Set TEXTBOOKS_DIR to use a personal textbook folder. Passwords, API keys, textbooks and local study progress stay on the host.

Run `npm run check` for TypeScript, lint, Vitest and the production build. The milestone passed 95 tests. For a browser smoke test, start at the board picker and complete the sequence above. Check the Solomon answer links, the selected difficulty on answer review, and the next topic on mobile and desktop.

## Resume point

Start with the source inventory in [the implementation plan](implementation_plan.md). For a first end-to-end bank, use AQA AS Coordinate Geometry, retain sheet identities and question/page references, and exclude the labelled Year 2 extension from an AS-only job. Follow [the generation brief](prompt.md) for Section A method coverage, exactly three B1 and two B2 questions per topic, diagrams, partially completed solutions and the coverage audit. The automated Gemini pipeline and downloadable LaTeX bank are pending. Keep the original sheets available alongside each generated bank.
