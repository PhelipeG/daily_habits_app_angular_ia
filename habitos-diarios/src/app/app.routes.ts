import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router, Routes } from '@angular/router';
import { OnboardingService } from '@core/onboarding/onboarding.service';
import { AppShellComponent } from './layout/app-shell.component';

const onboardingEntryGuard: CanActivateFn = () => {
  const onboardingService = inject(OnboardingService);
  const router = inject(Router);
  return onboardingService.hasCompleted() ? router.createUrlTree(['/habitos']) : true;
};

const appAccessGuard: CanMatchFn = () => {
  const onboardingService = inject(OnboardingService);
  const router = inject(Router);
  return onboardingService.hasCompleted() ? true : router.createUrlTree(['/onboarding']);
};

export const routes: Routes = [
  {
    path: 'onboarding',
    canActivate: [onboardingEntryGuard],
    loadComponent: () =>
      import('./features/habits/pages/habit-onboarding/habit-onboarding.component').then(
        (m) => m.HabitOnboardingComponent
      ),
  },
  {
    path: '',
    component: AppShellComponent,
    canMatch: [appAccessGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'habitos' },
      {
        path: 'habitos',
        loadChildren: () =>
          import('./features/habits/habits.routes').then((m) => m.habitsRoutes),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
