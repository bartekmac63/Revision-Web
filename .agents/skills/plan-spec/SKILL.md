
---
name: plan-spec
description: Drafts an implementation plan before writing code. Use when starting a new feature, refactor, or multi-file change.
---

Before editing files:
1. **Branch:** Create a temporary branch (`git checkout -b exp/<short-name>`) for multi-file refactors.
2. **Spec:** List Goal, exact Files Touched, Edge Cases/Risks, and Test Plan.
3. **Scale:** If 3+ independent files need identical updates, recommend spawning parallel `implementer` subagents.
4. Wait for user approval before modifying code.
