import { inject, Injectable, InjectionToken } from '@angular/core';
import { Habit } from '../models/habit.model';
import { LocalStorageService } from '@core/storage/local-storage.service';

export interface HabitRepository {
  load(): Habit[];
  save(habits: Habit[]): void;
}

export const HABIT_REPOSITORY = new InjectionToken<HabitRepository>('HABIT_REPOSITORY');

const STORAGE_KEY = 'habitos_diarios_v1';

@Injectable()
export class LocalHabitRepository implements HabitRepository {
  private readonly storage = inject(LocalStorageService);

  load(): Habit[] {
    const raw = this.storage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) {
        return [];
      }
      return (parsed as Partial<Habit>[]).map((row) => ({
        id: String(row.id ?? crypto.randomUUID()),
        title: String(row.title ?? ''),
        description: String(row.description ?? ''),
        completions: row.completions && typeof row.completions === 'object' ? row.completions : {},
        createdAt: String(row.createdAt ?? new Date().toISOString()),
        updatedAt: String(row.updatedAt ?? new Date().toISOString()),
      }));
    } catch {
      return [];
    }
  }

  save(habits: Habit[]): void {
    this.storage.setItem(STORAGE_KEY, JSON.stringify(habits));
  }
}
