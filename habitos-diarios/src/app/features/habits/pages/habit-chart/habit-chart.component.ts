import { DatePipe, PercentPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Habit } from '../../models/habit.model';
import { HabitService } from '../../services/habit.service';

interface ChartBar {
  label: string;
  value: number;
  width: number;
  colorClass: string;
  toneClass: string;
}

@Component({
  selector: 'app-habit-chart',
  imports: [RouterLink, DatePipe, PercentPipe],
  template: `
    <div class="flex flex-col gap-8 motion-enter">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <a routerLink="/habitos" class="text-sm font-medium text-violet-700 hover:text-violet-800">
            ← Voltar para hábitos
          </a>
          <h1 class="mt-3 text-2xl font-semibold tracking-tight text-slate-900">Gráfico de hábitos</h1>
          <p class="text-sm text-slate-600">
            Resumo de {{ today | date: 'EEEE, d MMMM' : undefined : 'pt-BR' }} com hábitos concluídos e pendentes.
          </p>
        </div>
        <a
          routerLink="/habitos/novo"
          class="lift-surface inline-flex items-center justify-center rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-violet-700"
        >
          Novo hábito
        </a>
      </div>

      @if (habits().length === 0) {
        <div class="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm motion-enter" style="--enter-delay: 90ms">
          <p class="text-slate-700">Nenhum hábito cadastrado.</p>
          <p class="mt-1 text-sm text-slate-500">Crie hábitos para visualizar o gráfico diário.</p>
        </div>
      } @else {
        <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm motion-enter lift-surface" style="--enter-delay: 80ms">
            <p class="text-sm text-slate-500">Hábitos cadastrados</p>
            <strong class="mt-3 block text-3xl font-semibold text-slate-900">{{ summary().total }}</strong>
          </article>

          <article class="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 shadow-sm motion-enter lift-surface" style="--enter-delay: 130ms">
            <p class="text-sm text-emerald-700">Concluídos</p>
            <strong class="mt-3 block text-3xl font-semibold text-emerald-950">{{ summary().completed }}</strong>
          </article>

          <article class="rounded-2xl border border-rose-200 bg-rose-50 p-5 shadow-sm motion-enter lift-surface" style="--enter-delay: 180ms">
            <p class="text-sm text-rose-700">Não concluídos</p>
            <strong class="mt-3 block text-3xl font-semibold text-rose-950">{{ summary().pending }}</strong>
          </article>

          <article class="rounded-2xl border border-sky-200 bg-sky-50 p-5 shadow-sm motion-enter lift-surface" style="--enter-delay: 230ms">
            <p class="text-sm text-sky-700">Hábitos de hoje</p>
            <strong class="mt-3 block text-3xl font-semibold text-sky-950">{{ summary().today }}</strong>
          </article>
        </section>

        <section class="grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
          <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm motion-enter" style="--enter-delay: 250ms">
            <div class="flex items-center justify-between gap-3">
              <div>
                <h2 class="text-lg font-semibold text-slate-900">Comparativo do dia</h2>
                <p class="text-sm text-slate-500">Cada barra mostra o volume atual da sua rotina.</p>
              </div>
              <span class="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
                {{ summary().completionRate | percent: '1.0-0' }} concluído
              </span>
            </div>

            <div class="mt-6 flex flex-col gap-5">
              @for (bar of chartBars(); track bar.label; let barIndex = $index) {
                <div class="flex flex-col gap-2 motion-enter" [style.--enter-delay]="(barIndex * 70 + 300) + 'ms'">
                  <div class="flex items-center justify-between gap-3 text-sm">
                    <span class="font-medium text-slate-700">{{ bar.label }}</span>
                    <span [class]="bar.toneClass">{{ bar.value }}</span>
                  </div>
                  <div class="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      class="h-full rounded-full progress-smooth"
                      [class]="bar.colorClass"
                      [style.width.%]="bar.width"
                    ></div>
                  </div>
                </div>
              }
            </div>
          </article>

          <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm motion-enter" style="--enter-delay: 320ms">
            <h2 class="text-lg font-semibold text-slate-900">Hábitos de hoje</h2>
            <p class="text-sm text-slate-500">Lista atual com o status de cada hábito.</p>

            <ul class="mt-6 flex flex-col gap-3">
              @for (habit of habits(); track habit.id; let habitIndex = $index) {
                <li class="flex items-start justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 motion-enter lift-surface" [style.--enter-delay]="(habitIndex * 55 + 360) + 'ms'">
                  <div class="min-w-0">
                    <p class="truncate font-medium text-slate-900">{{ habit.title }}</p>
                    @if (habit.description) {
                      <p class="mt-1 line-clamp-2 text-sm text-slate-500">{{ habit.description }}</p>
                    }
                  </div>
                  <span
                    class="shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold"
                    [class.bg-emerald-100]="doneToday(habit)"
                    [class.text-emerald-700]="doneToday(habit)"
                    [class.bg-rose-100]="!doneToday(habit)"
                    [class.text-rose-700]="!doneToday(habit)"
                  >
                    {{ doneToday(habit) ? 'Concluído' : 'Pendente' }}
                  </span>
                </li>
              }
            </ul>
          </article>
        </section>
      }
    </div>
  `,
})
export class HabitChartComponent {
  private readonly habitService = inject(HabitService);

  protected readonly habits = this.habitService.habits;
  protected readonly today = new Date();

  protected readonly summary = computed(() => {
    const habits = this.habits();
    const completed = habits.filter((habit) => this.habitService.isDoneToday(habit)).length;
    const total = habits.length;
    const pending = Math.max(total - completed, 0);

    return {
      total,
      completed,
      pending,
      today: total,
      completionRate: total > 0 ? completed / total : 0,
    };
  });

  protected readonly chartBars = computed<ChartBar[]>(() => {
    const summary = this.summary();
    const max = Math.max(summary.total, summary.completed, summary.pending, summary.today, 1);

    return [
      {
        label: 'Hábitos cadastrados',
        value: summary.total,
        width: (summary.total / max) * 100,
        colorClass: 'bg-violet-500',
        toneClass: 'font-semibold text-violet-700',
      },
      {
        label: 'Concluídos',
        value: summary.completed,
        width: (summary.completed / max) * 100,
        colorClass: 'bg-emerald-500',
        toneClass: 'font-semibold text-emerald-700',
      },
      {
        label: 'Não concluídos',
        value: summary.pending,
        width: (summary.pending / max) * 100,
        colorClass: 'bg-rose-500',
        toneClass: 'font-semibold text-rose-700',
      },
      {
        label: 'Hábitos de hoje',
        value: summary.today,
        width: (summary.today / max) * 100,
        colorClass: 'bg-sky-500',
        toneClass: 'font-semibold text-sky-700',
      },
    ];
  });

  protected doneToday(habit: Habit): boolean {
    return this.habitService.isDoneToday(habit);
  }
}
