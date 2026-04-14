# Repository Guidelines

## Source Of Truth
Read this file first. Then read the relevant skill under `.ai/skills/` before editing:
- `.ai/skills/habitos-repo-map/SKILL.md` for repo layout and change placement
- `.ai/skills/habitos-domain/SKILL.md` for habits data, persistence, and routing
- `.ai/skills/habitos-pages/SKILL.md` for standalone page and Tailwind UI patterns

Do not invent new architecture when an existing pattern already solves the problem.
Use the `context7` MCP server when you need current external documentation or API details, especially for Angular, Tailwind, Vitest, or npm tooling. Prefer it over guessing from memory when the behavior may have changed.

## Project Structure
This is a single Angular 21 app. Keep code under `src/`.
- `src/main.ts` boots `src/app/app.ts` through `src/app/app.config.ts`.
- `src/app/app.routes.ts` mounts the shell and lazy-loads the habits feature.
- `src/app/layout/` contains the shell and top-level navigation.
- `src/app/features/habits/` is the domain area: `models/`, `data/`, `services/`, `pages/`, and `habits.routes.ts`.
- `src/app/core/` holds shared infrastructure such as `LocalStorageService`.
- `public/` is for static assets copied to `dist/`.

## Conventions
Use the current stack as-is: standalone Angular components, signals/computed state, reactive forms, and Tailwind utilities in templates.
- Prefer path aliases from `tsconfig.json` such as `@core/*` and `@features/*`.
- Keep files named by role: `*.component.ts`, `*.service.ts`, `*.repository.ts`, `*.model.ts`.
- Keep UI copy in Portuguese and preserve the existing route segments like `/habitos` and `/habitos/grafico`.
- Keep persistence behind `HabitService` and `LocalHabitRepository`; components should not talk to storage directly.

## Commands
- `npm start` runs the app locally.
- `npm run build` produces `dist/`.
- `npm run watch` rebuilds on change.
- `npm test` runs unit tests.
- `npx tsc -p tsconfig.app.json --noEmit` checks the app TypeScript graph quickly.

## AI Behavior
When acting on this repo, stay local to the existing feature structure, prefer minimal diffs, and keep changes easy to reverse.
- Inspect the feature files before editing if the request touches habits.
- Reuse `HabitService` methods for create/update/delete/toggle flows.
- Prefer derived state with `computed` over ad hoc duplication.
- Add tests when behavior changes, especially in `service`, `repository`, or route-level code.
- Check `context7` before changing framework usage, CLI flags, config formats, or docs that may have drifted from the installed versions.

## Commit And Review
There is no useful Git history yet, so use short imperative commit messages such as `Add habits chart page`.
- Keep commits focused.
- PRs should include the change, the reason, and how it was validated.
- Include screenshots for UI changes.

## Data Notes
Habit records are stored in browser `localStorage` under `habitos_diarios_v1`. Treat stored data as untrusted and keep load logic defensive.
