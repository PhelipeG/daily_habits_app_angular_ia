import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HabitService } from '../../services/habit.service';
import { Habit } from '../../models/habit.model';

@Component({
  selector: 'app-habit-list',
  imports: [RouterLink, DatePipe],
  template: `
    <div class="flex flex-col gap-8 motion-enter">
      <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="text-2xl font-semibold tracking-tight text-slate-900">Seus hábitos</h1>
          <p class="text-sm text-slate-600">
            Hoje é {{ today | date: 'EEEE, d MMMM' : undefined : 'pt-BR' }} — marque o que já fez.
          </p>
        </div>
        <div class="flex flex-wrap gap-3">
          <a
            routerLink="/habitos/grafico"
            class="lift-surface inline-flex items-center justify-center rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Ver gráfico
          </a>
          <a
            routerLink="/habitos/novo"
            class="lift-surface inline-flex items-center justify-center rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
          >
            Novo hábito
          </a>
        </div>
      </div>

      @if (habits().length === 0) {
        <div
          class="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm motion-enter"
          style="--enter-delay: 80ms"
        >
          <p class="text-slate-700">Nenhum hábito ainda.</p>
          <p class="mt-1 text-sm text-slate-500">Crie o primeiro para começar a registrar seu dia.</p>
          <a
            routerLink="/habitos/novo"
            class="lift-surface mt-6 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Criar hábito
          </a>
        </div>
      } @else {
        <ul class="flex flex-col gap-3">
          @for (habit of habits(); track habit.id; let index = $index) {
            <li
              class="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between motion-enter lift-surface"
              [style.--enter-delay]="(index * 65 + 70) + 'ms'"
            >
              <div class="min-w-0 flex-1">
                <h2 class="truncate font-medium text-slate-900">{{ habit.title }}</h2>
                @if (habit.description) {
                  <p class="mt-1 line-clamp-2 text-sm text-slate-600">{{ habit.description }}</p>
                }
              </div>
              <div class="flex flex-wrap items-center gap-2 sm:justify-end">
                <button
                  type="button"
                  (click)="toggle(habit)"
                  [attr.aria-pressed]="doneToday(habit)"
                  class="toggle-pop lift-surface inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition"
                  [class.border-emerald-300]="doneToday(habit)"
                  [class.bg-emerald-50]="doneToday(habit)"
                  [class.text-emerald-900]="doneToday(habit)"
                  [class.border-slate-200]="!doneToday(habit)"
                  [class.bg-white]="!doneToday(habit)"
                  [class.text-slate-700]="!doneToday(habit)"
                  [class.hover:border-emerald-400]="!doneToday(habit)"
                >
                  <span
                    class="toggle-pop-icon flex h-5 w-5 items-center justify-center rounded border"
                    [class.border-emerald-500]="doneToday(habit)"
                    [class.bg-emerald-500]="doneToday(habit)"
                    [class.border-slate-300]="!doneToday(habit)"
                  >
                    @if (doneToday(habit)) {
                      <svg class="h-3.5 w-3.5 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path
                          fill-rule="evenodd"
                          d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                          clip-rule="evenodd"
                        />
                      </svg>
                    }
                  </span>
                  {{ doneToday(habit) ? 'Feito hoje' : 'Marcar hoje' }}
                </button>
                <a
                  [routerLink]="['/habitos', habit.id, 'editar']"
                  class="lift-surface rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Editar
                </a>
                <button
                  type="button"
                  (click)="remove(habit)"
                  class="lift-surface rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
                >
                  Excluir
                </button>
              </div>
            </li>
          }
        </ul>
      }
    </div>
  `,
})
export class HabitListComponent {
  private readonly habitService = inject(HabitService);

  protected readonly habits = this.habitService.habits;
  protected readonly today = new Date();

  protected doneToday(habit: Habit): boolean {
    return this.habitService.isDoneToday(habit);
  }

  protected toggle(habit: Habit): void {
    this.habitService.toggleToday(habit.id);
  }

  protected remove(habit: Habit): void {
    const ok = confirm(`Excluir o hábito "${habit.title}"?`);
    if (ok) {
      this.habitService.delete(habit.id);
    }
  }
}
