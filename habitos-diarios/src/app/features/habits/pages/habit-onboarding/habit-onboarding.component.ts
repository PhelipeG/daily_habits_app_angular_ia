import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { OnboardingService } from '@core/onboarding/onboarding.service';

interface OnboardingPhase {
  id: string;
  title: string;
  description: string;
  points: string[];
}

@Component({
  selector: 'app-habit-onboarding',
  imports: [],
  template: `
    <div class="onboarding-root motion-enter">
      <section class="onboarding-shell motion-enter" style="--enter-delay: 70ms">
        <div aria-hidden="true" class="onboarding-aura-wrap">
          <span class="onboarding-aura onboarding-aura-left"></span>
          <span class="onboarding-aura onboarding-aura-right"></span>
        </div>

        <header class="onboarding-header">
          <p class="onboarding-kicker">Bem-vindo ao Hábitos Diários</p>
          <h1 class="onboarding-title">Onboarding da aplicação</h1>
          <p class="onboarding-subtitle">
            Veja as funcionalidades principais em fases rápidas e entre na aplicação pronto para usar.
          </p>
        </header>

        <article class="onboarding-screen motion-enter" style="--enter-delay: 40ms">
          <p class="onboarding-counter">Fase {{ currentIndex() + 1 }} de {{ phases.length }}</p>

          <div
            class="onboarding-visual"
            [class.onboarding-visual-create]="phase().id === 'criar'"
            [class.onboarding-visual-check]="phase().id === 'marcar'"
            [class.onboarding-visual-manage]="phase().id === 'gerenciar'"
            [class.onboarding-visual-chart]="phase().id === 'grafico'"
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

          <h2 class="onboarding-phase-title">{{ phase().title }}</h2>
          <p class="onboarding-phase-description">{{ phase().description }}</p>

          <ul class="onboarding-points">
            @for (point of phase().points; track point) {
              <li>{{ point }}</li>
            }
          </ul>
        </article>

        <div class="onboarding-dots" aria-label="Fases do onboarding">
          @for (phaseItem of phases; track phaseItem.id; let phaseIndex = $index) {
            <button
              type="button"
              class="onboarding-dot"
              [class.is-active]="phaseIndex === currentIndex()"
              (click)="goToPhase(phaseIndex)"
              [attr.aria-label]="'Ir para fase ' + (phaseIndex + 1)"
            ></button>
          }
        </div>

        <footer class="onboarding-actions">
          <button
            type="button"
            (click)="previousPhase()"
            class="onboarding-btn onboarding-btn-muted"
            [disabled]="isFirstPhase()"
          >
            Fase anterior
          </button>

          @if (!isLastPhase()) {
            <button type="button" (click)="nextPhase()" class="onboarding-btn onboarding-btn-primary">
              Próxima fase
            </button>
          } @else {
            <button type="button" (click)="completeAndGo('/habitos')" class="onboarding-btn onboarding-btn-primary">
              Entrar na aplicação
            </button>
          }
        </footer>

        <div class="onboarding-skip">
          <button type="button" (click)="completeAndGo('/habitos')">Pular onboarding</button>
        </div>
      </section>
    </div>
  `,
})
export class HabitOnboardingComponent {
  private readonly onboardingService = inject(OnboardingService);
  private readonly router = inject(Router);

  protected readonly phases: OnboardingPhase[] = [
    {
      id: 'criar',
      title: 'Crie hábitos em segundos',
      description:
        'Cadastre um hábito com nome e descrição opcional para iniciar sua rotina de forma clara.',
      points: ['Acesse "Novo hábito"', 'Defina um objetivo simples e mensurável', 'Salve e volte para a lista'],
    },
    {
      id: 'marcar',
      title: 'Marque o que fez hoje',
      description:
        'No painel principal, use "Marcar hoje" para registrar conclusão diária com um toque.',
      points: ['Use o botão na linha do hábito', 'Acompanhe o status concluído/pendente', 'Mantenha consistência diária'],
    },
    {
      id: 'gerenciar',
      title: 'Edite e organize sua rotina',
      description:
        'Atualize ou remova hábitos quando sua rotina mudar para manter foco no que importa.',
      points: ['Edite título e descrição a qualquer momento', 'Exclua hábitos que não fazem mais sentido', 'Mantenha sua lista limpa e útil'],
    },
    {
      id: 'grafico',
      title: 'Visualize seu progresso',
      description:
        'Use o gráfico para comparar concluídos e pendentes e ajustar sua execução ao longo dos dias.',
      points: ['Abra a aba "Gráfico"', 'Observe taxa de conclusão do dia', 'Refine metas com base no resumo'],
    },
  ];

  protected readonly currentIndex = signal(0);

  protected readonly phase = computed(() => this.phases[this.currentIndex()]);
  protected readonly isFirstPhase = computed(() => this.currentIndex() === 0);
  protected readonly isLastPhase = computed(() => this.currentIndex() === this.phases.length - 1);

  protected goToPhase(index: number): void {
    if (index < 0 || index >= this.phases.length) {
      return;
    }
    this.currentIndex.set(index);
  }

  protected previousPhase(): void {
    if (this.isFirstPhase()) {
      return;
    }
    this.currentIndex.update((current) => current - 1);
  }

  protected nextPhase(): void {
    if (this.isLastPhase()) {
      return;
    }
    this.currentIndex.update((current) => current + 1);
  }

  protected completeAndGo(url: string): void {
    this.onboardingService.complete();
    void this.router.navigateByUrl(url);
  }
}
