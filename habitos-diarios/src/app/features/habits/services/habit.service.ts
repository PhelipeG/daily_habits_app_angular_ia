import { computed, inject, Injectable, signal } from '@angular/core';
import { HABIT_REPOSITORY, HabitRepository } from '../data/habit.repository';
import { CreateHabitDto, Habit, UpdateHabitDto } from '../models/habit.model';

@Injectable({ providedIn: 'root' })
export class HabitService {
  private readonly repository = inject<HabitRepository>(HABIT_REPOSITORY);

  private readonly _habits = signal<Habit[]>(this.repository.load());

  readonly habits = this._habits.asReadonly();

  readonly habitCount = computed(() => this._habits().length);

  private persist(): void {
    this.repository.save(this._habits());
  }

  private nowIso(): string {
    return new Date().toISOString();
  }

  todayKey(): string {
    return this.nowIso().slice(0, 10);
  }

  create(dto: CreateHabitDto): Habit {
    const ts = this.nowIso();
    const habit: Habit = {
      id: crypto.randomUUID(),
      title: dto.title.trim(),
      description: dto.description.trim(),
      completions: {},
      createdAt: ts,
      updatedAt: ts,
    };
    this._habits.update((list) => [habit, ...list]);
    this.persist();
    return habit;
  }

  update(id: string, dto: UpdateHabitDto): Habit | undefined {
    let updated: Habit | undefined;
    this._habits.update((list) =>
      list.map((h) => {
        if (h.id !== id) {
          return h;
        }
        const next: Habit = {
          ...h,
          title: dto.title !== undefined ? dto.title.trim() : h.title,
          description: dto.description !== undefined ? dto.description.trim() : h.description,
          updatedAt: this.nowIso(),
        };
        updated = next;
        return next;
      }),
    );
    this.persist();
    return updated;
  }

  delete(id: string): void {
    this._habits.update((list) => list.filter((h) => h.id !== id));
    this.persist();
  }

  getById(id: string): Habit | undefined {
    return this._habits().find((h) => h.id === id);
  }

  toggleToday(id: string): void {
    const key = this.todayKey();
    this._habits.update((list) =>
      list.map((h) => {
        if (h.id !== id) {
          return h;
        }
        const nextCompletions = { ...h.completions };
        if (nextCompletions[key]) {
          delete nextCompletions[key];
        } else {
          nextCompletions[key] = true;
        }
        return {
          ...h,
          completions: nextCompletions,
          updatedAt: this.nowIso(),
        };
      }),
    );
    this.persist();
  }

  isDoneToday(habit: Habit): boolean {
    return !!habit.completions[this.todayKey()];
  }
}
