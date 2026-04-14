import { Routes } from '@angular/router';
import { HabitChartComponent } from './pages/habit-chart/habit-chart.component';
import { HabitFormComponent } from './pages/habit-form/habit-form.component';
import { HabitListComponent } from './pages/habit-list/habit-list.component';

export const habitsRoutes: Routes = [
  { path: '', component: HabitListComponent },
  { path: 'grafico', component: HabitChartComponent },
  { path: 'novo', component: HabitFormComponent },
  { path: ':id/editar', component: HabitFormComponent },
];
