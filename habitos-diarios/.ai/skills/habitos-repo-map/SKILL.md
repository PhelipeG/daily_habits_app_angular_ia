---
name: habitos-repo-map
description: Use when navigating this Angular repository, deciding where a change belongs, or planning a file layout. Covers the app shell, feature-first structure, path aliases, and validation commands.
---

# Repository Map

This repository is a single Angular 21 application. Keep changes under `src/` unless you are updating root config or AI guidance.

## Mental Model

- `src/main.ts` bootstraps the app.
- `src/app/app.config.ts` wires providers, locale, and repository bindings.
- `src/app/app.routes.ts` owns shell-level routing and lazy loads the habits feature.
- `src/app/layout/` holds the shell and nav.
- `src/app/features/habits/` is the only domain feature and should remain the home for habits work.
- `src/app/core/` is for infrastructure services only.

## Placement Rules

- Put habit UI in `src/app/features/habits/pages/`.
- Put domain state and business logic in `src/app/features/habits/services/`.
- Put persistence adapters in `src/app/features/habits/data/`.
- Put shared primitives in `src/app/features/habits/models/`.
- Do not create a new shared-state layer, store library, or generic feature framework unless the current pattern cannot express the change.

## What To Reuse

- Use `@core/*` and `@features/*` aliases instead of deep relative imports when they improve clarity.
- Preserve the Portuguese route segments already in use: `/habitos`, `/habitos/novo`, `/habitos/grafico`, `/:id/editar`.
- Keep the app shell, routing, and feature navigation aligned.

## Validation

For code changes, prefer the smallest useful check set:

```bash
npx tsc -p tsconfig.app.json --noEmit
npm test
npm run build
```

If a change only touches copy or layout, type-checking plus a targeted UI review is usually enough.
