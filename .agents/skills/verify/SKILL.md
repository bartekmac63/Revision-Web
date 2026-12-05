---
name: verify
description: Runs the project's full verification check suite and fixes failures. Use before declaring any task complete.
---

1. Run `npm run check` and capture the first failing stage.
2. Fix failures caused by the current change and preserve existing working-tree edits. Keep tests that describe intended behavior.
3. If a failure appears pre-existing, compare it with the branch baseline. Report the blocker if it falls outside the requested scope.
4. Re-run `npm run check` after fixes and report which checks passed and which remain blocked.
