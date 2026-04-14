export interface Habit {
  id: string;
  title: string;
  description: string;
  /** Datas `YYYY-MM-DD` em que o hábito foi concluído. */
  completions: Record<string, true>;
  createdAt: string;
  updatedAt: string;
}

export type CreateHabitDto = Pick<Habit, 'title' | 'description'>;

export type UpdateHabitDto = Partial<Pick<Habit, 'title' | 'description'>>;
