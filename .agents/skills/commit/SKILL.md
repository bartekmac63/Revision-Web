---
name: commit
description: Stages and commits changes using Conventional Commits. Use when the user asks to commit, save progress, or wrap up a verified task.
---
---
1. Run ``git status`` and ``git diff`` to inspect all modified files.
2. Ensure changes are small and atomic (split unrelated changes into separate commits).
3. Write a commit message using Conventional Commits format: ``<type>(<scope>): <short imperative summary>`` (e.g., ``feat(auth): add session timeout check`` or ``fix(parser): handle empty input``).
4. Run ``git commit`` and confirm the pre-commit hook passes.
5. Do not push to github until the user asks to
6. NEVER tag yourself in the github repo as a contributor
---