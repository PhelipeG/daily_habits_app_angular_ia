import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HabitService } from '../../services/habit.service';

@Component({
  selector: 'app-habit-form',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="mx-auto max-w-lg motion-enter">
      <div class="mb-8">
        <a
          routerLink="/habitos"
          class="text-sm font-medium text-violet-700 hover:text-violet-800"
        >
          ← Voltar
        </a>
        <h1 class="mt-4 text-2xl font-semibold tracking-tight text-slate-900">
          {{ isEditMode ? 'Editar hábito' : 'Novo hábito' }}
        </h1>
        <p class="mt-1 text-sm text-slate-600">
          {{ isEditMode ? 'Atualize os dados do seu hábito.' : 'Defina um nome e uma nota opcional.' }}
        </p>
      </div>

      <form
        class="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm motion-enter"
        style="--enter-delay: 70ms"
        [formGroup]="form"
        (ngSubmit)="submit()"
      >
        <div class="flex flex-col gap-2">
          <label for="title" class="text-sm font-medium text-slate-800">Nome</label>
          <input
            id="title"
            type="text"
            formControlName="title"
            autocomplete="off"
            class="rounded-lg border border-slate-300 px-3 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
            placeholder="Ex.: Meditar 10 minutos"
          />
          @if (form.controls.title.touched && form.controls.title.hasError('required')) {
            <span class="text-sm text-red-600">Informe um nome.</span>
          }
          @if (form.controls.title.touched && form.controls.title.hasError('maxlength')) {
            <span class="text-sm text-red-600">Máximo de 120 caracteres.</span>
          }
        </div>

        <div class="flex flex-col gap-2">
          <label for="description" class="text-sm font-medium text-slate-800">Descrição (opcional)</label>
          <textarea
            id="description"
            rows="4"
            formControlName="description"
            class="resize-y rounded-lg border border-slate-300 px-3 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
            placeholder="Detalhes ou lembretes para você mesmo."
          ></textarea>
          @if (form.controls.description.touched && form.controls.description.hasError('maxlength')) {
            <span class="text-sm text-red-600">Máximo de 500 caracteres.</span>
          }
        </div>

        <div class="flex flex-wrap gap-3">
          <button
            type="submit"
            class="lift-surface inline-flex flex-1 items-center justify-center rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
            [disabled]="form.invalid"
          >
            Salvar
          </button>
          <a
            routerLink="/habitos"
            class="lift-surface inline-flex flex-1 items-center justify-center rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 sm:flex-none"
          >
            Cancelar
          </a>
        </div>
      </form>
    </div>
  `,
})
export class HabitFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly habitService = inject(HabitService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  private readonly habitId = this.route.snapshot.paramMap.get('id');
  protected readonly isEditMode = !!this.habitId;

  protected readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(120)]],
    description: ['', [Validators.maxLength(500)]],
  });

  constructor() {
    const id = this.habitId;
    if (!id) {
      return;
    }
    const habit = this.habitService.getById(id);
    if (!habit) {
      void this.router.navigate(['/habitos']);
      return;
    }
    this.form.patchValue({
      title: habit.title,
      description: habit.description,
    });
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { title, description } = this.form.getRawValue();
    if (this.habitId) {
      this.habitService.update(this.habitId, { title, description });
    } else {
      this.habitService.create({ title, description });
    }
    void this.router.navigate(['/habitos']);
  }
}
