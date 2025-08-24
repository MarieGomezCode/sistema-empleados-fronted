// src/app/features/dashboard/dashboard-home/dashboard-home.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EmpleadoService } from '../../../core/services/empleado.service';
import { DepartamentoService } from '../../../core/services/departamento.service';
import { CurrencyConPipe } from '../../../shared/pipes/currency-cop.pipe';
import { EstadoEmpleadoPipe } from '../../../shared/pipes/estado-empleado.pipe';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule, RouterModule, CurrencyConPipe, EstadoEmpleadoPipe],
  template: `
    <div class="dashboard-container">
      <div class="dashboard-header">
        <h1>Dashboard</h1>
        <p>Resumen general del sistema de empleados</p>
      </div>

      <!-- Tarjetas de estadísticas -->
      <div class="stats-grid">
        <div class="stat-card primary">
          <div class="stat-icon">
            <i class="fas fa-users"></i>
          </div>
          <div class="stat-content">
            <h3>{{ estadisticas.totalEmpleados || 0 }}</h3>
            <p>Total Empleados</p>
            <span class="stat-trend positive">
              <i class="fas fa-arrow-up"></i> +5.2%
            </span>
          </div>
        </div>

        <div class="stat-card success">
          <div class="stat-icon">
            <i class="fas fa-user-check"></i>
          </div>
          <div class="stat-content">
            <h3>{{ estadisticas.totalACTIVO || 0 }}</h3>
            <p>Empleados Activos</p>
            <span class="stat-trend positive">
              <i class="fas fa-arrow-up"></i> +2.1%
            </span>
          </div>
        </div>

        <div class="stat-card info">
          <div class="stat-icon">
            <i class="fas fa-building"></i>
          </div>
          <div class="stat-content">
            <h3>{{ estadisticasDepartamentos.totalActivos || 0 }}</h3>
            <p>Departamentos Activos</p>
            <span class="stat-trend neutral">
              <i class="fas fa-minus"></i> 0%
            </span>
          </div>
        </div>

        <div class="stat-card warning">
          <div class="stat-icon">
            <i class="fas fa-dollar-sign"></i>
          </div>
          <div class="stat-content">
            <h3>{{ estadisticasDepartamentos.presupuestoTotalActivos | currencyCop }}</h3>
            <p>Presupuesto Total</p>
            <span class="stat-trend positive">
              <i class="fas fa-arrow-up"></i> +8.3%
            </span>
          </div>
        </div>
      </div>

      <!-- Sección de acciones rápidas -->
      <div class="quick-actions">
        <h2>Acciones Rápidas</h2>
        <div class="actions-grid">
          <a routerLink="/empleados/nuevo" class="action-card">
            <i class="fas fa-user-plus"></i>
            <h3>Nuevo Empleado</h3>
            <p>Registrar un nuevo empleado en el sistema</p>
          </a>

          <a routerLink="/departamentos/nuevo" class="action-card">
            <i class="fas fa-plus-square"></i>
            <h3>Nuevo Departamento</h3>
            <p>Crear un nuevo departamento</p>
          </a>

          <a routerLink="/empleados" class="action-card">
            <i class="fas fa-list"></i>
            <h3>Ver Empleados</h3>
            <p>Listar y gestionar empleados</p>
          </a>

          <a routerLink="/departamentos" class="action-card">
            <i class="fas fa-building"></i>
            <h3>Ver Departamentos</h3>
            <p>Gestionar departamentos</p>
          </a>
        </div>
      </div>

      <!-- Empleados recientes -->
      <div class="recent-section" *ngIf="empleadosRecientes.length > 0">
        <div class="section-header">
          <h2>Empleados Recientes</h2>
          <a routerLink="/empleados" class="view-all-link">Ver todos</a>
        </div>
        
        <div class="recent-grid">
          <div *ngFor="let empleado of empleadosRecientes" class="recent-card">
            <div class="employee-avatar">
              <i class="fas fa-user"></i>
            </div>
            <div class="employee-info">
              <h4>{{ empleado.nombreCompleto }}</h4>
              <p class="employee-role">{{ empleado.cargo }}</p>
              <p class="employee-department">{{ empleado.departamento?.nombre }}</p>
              <span class="employee-status" [class]="'status-' + (empleado.estado | estadoEmpleado:'class')">
                {{ empleado.estado | estadoEmpleado }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./dashboard-home.component.scss']
})
export class DashboardHomeComponent implements OnInit {
  estadisticas: any = {};
  estadisticasDepartamentos: any = {};
  empleadosRecientes: any[] = [];
  cargando = false;

  constructor(
    private empleadoService: EmpleadoService,
    private departamentoService: DepartamentoService
  ) {}

  ngOnInit() {
    this.cargarEstadisticas();
    this.cargarEmpleadosRecientes();
  }

  cargarEstadisticas() {
    // Cargar estadísticas de empleados
    this.empleadoService.obtenerEstadisticas().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.estadisticas = response.data;
        }
      }
    });

    // Cargar estadísticas de departamentos
    this.departamentoService.obtenerEstadisticas().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.estadisticasDepartamentos = response.data;
        }
      }
    });
  }

  cargarEmpleadosRecientes() {
    // Obtener los últimos 6 empleados creados
    const params = {
      page: 0,
      size: 6,
      sortBy: 'fechaCreacion',
      sortDir: 'desc'
    };

    this.empleadoService.listarEmpleados(params).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.empleadosRecientes = response.data.content || [];
        }
      }
    });
  }
}
