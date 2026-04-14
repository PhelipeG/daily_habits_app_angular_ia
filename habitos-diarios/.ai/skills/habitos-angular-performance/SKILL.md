---
name: habitos-angular-performance
description: Use when profiling or optimizing this Angular 21 habits app for faster initial load, smaller bundles, smoother rendering, or reduced change-detection work. Covers route-level code splitting, @defer, signals/computed state, template hot paths, and validation of performance changes.
---

# Angular Performance

## Start With Measurement

- Decide whether the problem is initial load, navigation, interaction latency, or repeated rerenders.
- Profile before changing code. Use Angular DevTools and Chrome DevTools to confirm the bottleneck.
- Use `npm run build` after changes to verify the bundle still builds cleanly.
- Keep the simplest implementation unless the bottleneck is measurable.

## Fit The Existing App

- Keep changes inside `src/app/features/habits/` unless the optimization is truly app-wide.
- Preserve the existing lazy route split in `src/app/app.routes.ts` and `src/app/features/habits/habits.routes.ts`.
- Prefer small local fixes over introducing state libraries, virtualization libraries, or a new architecture.

## High-Value Fixes

- Use `computed` for derived totals, filtered arrays, chart data, and other read-heavy values.
- Keep signals as the source of truth; avoid duplicating state in components.
- In templates, use stable `track` keys on every `@for`.
- Avoid repeated helper calls in templates when the same value is used in multiple bindings.
- Use `@defer` for heavy below-the-fold or secondary UI, but do not defer content that must render immediately.
- Split a page with `loadComponent` or route lazy loading only when the boundary yields a real bundle-size win.
- Keep `localStorage` reads and writes behind `HabitService` or the repository layer, and avoid extra persistence churn.
- Prefer single-pass derivations over multiple filters/maps when the same data is reused.
- Reuse the existing Tailwind UI patterns instead of adding a heavier component library for simple screens.

## Code Smells To Check

- Template expressions that call the same helper many times.
- Large `@for` blocks without `track`.
- Recomputing the same summary in multiple places from the same habit list.
- Synchronous work inside click handlers that could be derived once.
- Repeated date formatting or `todayKey()`-style work in render paths.
- A new chart or visualization library for simple counts and bars.

## Validation

- Run `npx tsc -p tsconfig.app.json --noEmit`.
- Run `npm test` when logic changes.
- Run `npm run build` after performance-related edits to confirm the final output still behaves as expected.
- If the fix targets rendering, verify the affected page in the browser and compare before/after interaction latency.
