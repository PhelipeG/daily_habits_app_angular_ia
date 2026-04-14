---
name: habitos-domain
description: Use when changing the habits data model, repository, service, persistence, or route behavior. Captures the localStorage-backed CRUD flow and daily completion rules used by this project.
---

# Habits Domain

## Core Rules

- `Habit` lives in `src/app/features/habits/models/habit.model.ts`.
- `LocalHabitRepository` implements `HabitRepository` and persists JSON in browser `localStorage` under `habitos_diarios_v1`.
- `HABIT_REPOSITORY` is the injection token; `src/app/app.config.ts` binds it to `LocalHabitRepository`.
- `HabitService` owns all runtime state. It loads once into a signal, exposes `habits`, and persists after each mutation.

## Business Logic

- Keep IDs as `crypto.randomUUID()`.
- Keep timestamps as ISO strings.
- `todayKey()` returns the `YYYY-MM-DD` slice used for daily completion.
- `isDoneToday()` and `toggleToday()` are the canonical daily-status helpers.
- `create()`, `update()`, `delete()`, and `getById()` are the only CRUD entry points.
- Trim `title` and `description` before persisting.
- Guard `load()` against malformed stored data; invalid JSON or shape should return an empty list, not throw.

## Change Guidance

- Extend `HabitService` first when adding habits behavior.
- Keep components storage-free; they should call the service only.
- Route changes for this domain belong in `src/app/features/habits/habits.routes.ts`.
- Preserve the current behavior that the service persists immediately after state changes.

## Common Edits

- Add a derived `computed` when a page needs totals or chart data.
- Add repository logic only when persistence format changes.
- Add tests when behavior changes in the service or repository.
