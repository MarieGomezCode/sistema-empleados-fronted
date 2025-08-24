// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard-home/dashboard-home.component').then(m => m.DashboardHomeComponent)
      },
      {
        path: 'empleados',
        children: [
          {
            path: '',
            loadComponent: () => import('./features/empleados/empleado-list/empleado-list.component').then(m => m.EmpleadoListComponent)
          },
          {
            path: 'nuevo',
            loadComponent: () => import('./features/empleados/empleado-form/empleado-form.component').then(m => m.EmpleadoFormComponent)
          },
          {
            path: ':id',
            loadComponent: () => import('./features/empleados/empleado-detail/empleado-detail.component').then(m => m.EmpleadoDetailComponent)
          },
          {
            path: ':id/editar',
            loadComponent: () => import('./features/empleados/empleado-form/empleado-form.component').then(m => m.EmpleadoFormComponent)
          }
        ]
      },
      {
        path: 'departamentos',
        children: [
          {
            path: '',
            loadComponent: () => import('./features/departamentos/departamento-list/departamento-list.component').then(m => m.DepartamentoListComponent)
          },
          {
            path: 'nuevo',
            loadComponent: () => import('./features/departamentos/departamento-form/departamento-form.component').then(m => m.DepartamentoFormComponent)
          },
          {
            path: ':id',
            loadComponent: () => import('./features/departamentos/departamento-detail/departamento-detail.component').then(m => m.DepartamentoDetailComponent)
          },
          {
            path: ':id/editar',
            loadComponent: () => import('./features/departamentos/departamento-form/departamento-form.component').then(m => m.DepartamentoFormComponent)
          }
        ]
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];