---
name: verify
description: Runs the project's full verification check suite and fixes failures. Use before declaring any task complete.
---

1. Run ``.\check.ps1`` in the terminal.
2. If any check fails (formatting, linting, type checking, or tests), fix the root cause in the code—not the test—unless the test itself is outdated or wrong.
3. Re-run ``.\check.ps1`` until it exits with code 0.
4. Report pass/fail status and summarize what changed.