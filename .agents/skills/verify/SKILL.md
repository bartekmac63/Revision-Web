---
name: verify
description: Runs the project's full verification check suite and fixes failures. Use before declaring any task complete.
---

1. Run `npm run check` in the terminal.
2. If any check fails (formatting, linting, type checking, or tests), fix the root cause in the code—not the test—unless the test itself is outdated or wrong.
3. **Circuit Breaker:** If `npm run check` fails twice on the exact same error, run `git restore .` to roll back broken edits and diagnose from scratch.
4. Re-run `npm run check` until it exits with code 0.
5. Report pass/fail status and summarize what changed.
