---
name: revision-app-router
description: Develop Revision Web pages, components, and Next.js App Router handlers. Use for routing, site access integration, storage-backed handlers, and worksheet rendering.
---

# Revision Web App Router

- Use the existing boundaries in `src/app/`, `src/components/`, and `src/lib/`. Keep database and filesystem access on the server. Add client components where a browser API or interaction requires them.
- Trace route additions through `src/proxy.ts` and the access rules in `AGENTS.md`. Reuse existing auth and configuration helpers. Use `src/lib/config.ts` for storage roots and keep persisted paths relative so the database remains portable across hosts.
- Write route tests first. Extend the relevant suite in `src/lib/__tests__/` with explicit Vitest imports. Follow the existing pattern of calling handler exports with `NextRequest` and asserting response status, headers, or body as relevant.
- For worksheet generation or print changes, follow the schema fields and KaTeX print requirements in `AGENTS.md`. Check display equations in print preview when changing layout.
- Run the focused suite with `npm test -- <path/to/test>`, then follow the `verify` skill.
