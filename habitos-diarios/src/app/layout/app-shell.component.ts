import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-dvh flex flex-col">
      <header
        class="relative overflow-hidden border-b border-slate-200/80 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70 motion-enter motion-enter-fast"
      >
        <div aria-hidden="true" class="pointer-events-none absolute inset-0">
          <span class="header-orb header-orb-left"></span>
          <span class="header-orb header-orb-right"></span>
        </div>

        <div class="relative mx-auto flex max-w-3xl flex-col gap-4 px-4 py-4 sm:px-6">
          <a routerLink="/habitos" class="group flex flex-col">
            <span class="text-lg font-semibold tracking-tight text-slate-900 group-hover:text-violet-700"
              >Hábitos diários</span
            >
            <span class="text-xs text-slate-500">Organize e acompanhe sua rotina</span>
          </a>
          <nav class="flex flex-wrap gap-2">
            <a
              routerLink="/habitos"
              routerLinkActive="bg-slate-900 text-white"
              [routerLinkActiveOptions]="{ exact: true }"
              class="lift-surface rounded-full px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
            >
              Hábitos
            </a>
            <a
              routerLink="/habitos/grafico"
              routerLinkActive="bg-slate-900 text-white"
              class="lift-surface rounded-full px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
            >
              Gráfico
            </a>
          </nav>
        </div>
      </header>
      <main
        class="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-8 sm:px-6 motion-enter"
        style="--enter-delay: 90ms"
      >
        <router-outlet />
      </main>
    </div>
  `,
})
export class AppShellComponent {}
