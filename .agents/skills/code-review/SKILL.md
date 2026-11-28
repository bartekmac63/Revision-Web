---
name: code-review
description: Reviews code diffs for correctness, edge cases, style, and performance. Use when reviewing pull requests or auditing changes before committing.
---

Inspect the current git diff and check for:
1. **Correctness:** Does the logic satisfy all requirements without silent failures?
2. **Edge Cases:** Are null/empty values, timeouts, and invalid inputs handled?
3. **Style & Types:** Does it follow project conventions with strict type annotations and no dead code?
4. **Performance:** Are there unnecessary loops, redundant network/DB calls, or memory leaks?
