---
name: habitos-pages
description: Use when creating or editing standalone habit pages in src/app/features/habits/pages/. Covers the Angular template style, Tailwind utility patterns, reactive forms, and local page state used by this project.
---

# Habit Pages

## Current Page Style

- Pages are standalone Angular components.
- Templates are inline when the component stays readable.
- State comes from `HabitService` and is often wrapped in `computed` for summaries or chart data.
- Templates use Angular control flow (`@if`, `@for`) instead of adding helper abstractions.

## UI Rules

- Keep navigation as `RouterLink` / `RouterLinkActive`.
- Keep buttons, cards, and inputs in the existing rounded, light, Tailwind style.
- Use `DatePipe` and `PercentPipe` for visible dates or percentages when the page needs them.
- Use `ReactiveFormsModule`, `FormBuilder`, and `Validators` for forms.
- Mark forms touched before submit when invalid.
- Keep chart-like views simple: derived arrays, width percentages, and semantic cards. Do not add a chart library for routine habit summaries.

## Page Patterns

- List pages should expose the current habits, a clear empty state, and primary actions such as create, edit, delete, and toggle-today.
- Form pages should load from the route id, patch values for edit mode, and redirect back to `/habitos` after save.
- Summary or chart pages should reuse the same service-derived counts the list uses instead of recomputing new domain rules.

## Avoid

- Do not introduce a second styling system or a separate component library.
- Do not move simple page state into services unless the logic is truly shared.
- Do not split a small page into multiple files unless the component becomes hard to read.
