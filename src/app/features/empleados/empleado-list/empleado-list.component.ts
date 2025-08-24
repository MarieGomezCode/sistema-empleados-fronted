// src/app/features/empleados/empleado-list/empleado-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EmpleadoService } from '../../../core/services/empleado.service';
import { Empleado} from '../../../models/empleado';
import { PaginatedResponse } from '../../../models/pagination';
import { NotificationService } from '../../../core/services/notification.service';
import { EstadoEmpleado } from '../../../models/estado-empleado';

@Component({
  selector: 'app-empleado-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="empleado-list-container">
      <div class="header">
        <h2>Gestión de Empleados</h2>
        <button class="btn-primary" routerLink="/empleados/nuevo">
          <i class="fas fa-plus"></i> Nuevo Empleado
        </button>
      </div>

      <!-- Filtros -->
      <div class="filters-section">
        <div class="filters-grid">
          <input
            type="text"
            placeholder="Buscar por nombre..."
            [(ngModel)]="filtros.nombre"
            (keyup.enter)="buscar()"
            class="form-control"
          >
          
          <select [(ngModel)]="filtros.estado" class="form-control">
            <option value="">Todos los estados</option>
            <option *ngFor="let estado of estadosEmpleado" [value]="estado">
              {{ estado }}
            </option>
          </select>

          <input
            type="number"
            placeholder="Salario mínimo"
            [(ngModel)]="filtros.salarioMin"
            class="form-control"
          >

          <button class="btn-secondary" (click)="buscar()">
            <i class="fas fa-search"></i> Buscar
          </button>
          
          <button class="btn-outline" (click)="limpiarFiltros()">
            <i class="fas fa-times"></i> Limpiar
          </button>
        </div>
      </div>

      <!-- Loading -->
      <div *ngIf="cargando" class="loading">
        <i class="fas fa-spinner fa-spin"></i> Cargando empleados...
      </div>

      <!-- Lista de empleados -->
      <div *ngIf="!cargando" class="empleados-grid">
        <div 
          *ngFor="let empleado of empleados" 
          class="empleado-card"
          [class.inactivo]="empleado.estado !== 'ACTIVO'"
        >
          <div class="empleado-header">
            <h3>{{ empleado.nombreCompleto }}</h3>
            <span class="estado-badge" [class]="'estado-' + empleado.estado.toLowerCase()">
              {{ empleado.estado }}
            </span>
          </div>

          <div class="empleado-info">
            <p><i class="fas fa-envelope"></i> {{ empleado.email }}</p>
            <p><i class="fas fa-building"></i> {{ empleado.departamento?.nombre }}</p>
            <p><i class="fas fa-briefcase"></i> {{ empleado.cargo }}</p>
            <p><i class="fas fa-dollar-sign"></i> {{ empleado.salario | currency:'USD':'symbol':'1.0-0' }}</p>
            <p><i class="fas fa-calendar"></i> {{ empleado.fechaContratacion | date:'dd/MM/yyyy' }}</p>
          </div>

          <div class="empleado-actions">
            <button 
              class="btn-sm btn-primary" 
              [routerLink]="['/empleados', empleado.id]"
              title="Ver detalles"
            >
              <i class="fas fa-eye"></i>
            </button>
            
            <button 
              class="btn-sm btn-secondary" 
              [routerLink]="['/empleados', empleado.id, 'editar']"
              title="Editar"
            >
              <i class="fas fa-edit"></i>
            </button>

            <div class="dropdown">
              <button class="btn-sm btn-outline dropdown-toggle" (click)="toggleDropdown(empleado.id!)">
                <i class="fas fa-ellipsis-v"></i>
              </button>
              <div 
                class="dropdown-menu" 
                [class.show]="dropdownAbierto === empleado.id"
              >
                <button (click)="cambiarEstado(empleado, EstadoEmpleado.ACTIVO)" 
        [disabled]="empleado.estado === EstadoEmpleado.ACTIVO">
  Activar
</button>
<button (click)="cambiarEstado(empleado, EstadoEmpleado.INACTIVO)"
        [disabled]="empleado.estado === EstadoEmpleado.INACTIVO">
  Desactivar
</button>
<button (click)="cambiarEstado(empleado, EstadoEmpleado.SUSPENDIDO)"
        [disabled]="empleado.estado === EstadoEmpleado.SUSPENDIDO">
  Suspender
</button>

                <hr>
                <button (click)="abrirModalTransferencia(empleado)" class="text-primary">
                  Transferir
                </button>
                <button (click)="abrirModalSalario(empleado)" class="text-success">
                  Ajustar Salario
                </button>
                <hr>
                <button (click)="despedirEmpleado(empleado)" class="text-danger">
                  Despedir
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Mensaje si no hay empleados -->
      <div *ngIf="!cargando && empleados.length === 0" class="empty-state">
        <i class="fas fa-users fa-3x"></i>
        <h3>No se encontraron empleados</h3>
        <p>No hay empleados que coincidan con los criterios de búsqueda.</p>
        <button class="btn-primary" routerLink="/empleados/nuevo">
          Crear primer empleado
        </button>
      </div>

      <!-- Paginación -->
      <div *ngIf="paginacion && paginacion.totalPages > 1" class="pagination">
        <button 
          class="btn-outline"
          [disabled]="!paginacion.hasPrevious"
          (click)="cambiarPagina(paginacion.currentPage - 1)"
        >
          <i class="fas fa-chevron-left"></i> Anterior
        </button>

        <span class="pagination-info">
          Página {{ paginacion.currentPage + 1 }} de {{ paginacion.totalPages }}
          ({{ paginacion.totalItems }} empleados)
        </span>

        <button 
          class="btn-outline"
          [disabled]="!paginacion.hasNext"
          (click)="cambiarPagina(paginacion.currentPage + 1)"
        >
          Siguiente <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  `,
  styleUrls: ['./empleado-list.component.scss']
})
export class EmpleadoListComponent implements OnInit {
  empleados: Empleado[] = [];
  cargando = false;
  dropdownAbierto: number | null = null;
  paginacion?: PaginatedResponse<Empleado>;
   EstadoEmpleado = EstadoEmpleado;
  estadosEmpleado = Object.values(EstadoEmpleado);

  filtros = {
    nombre: '',
    estado: '',
    salarioMin: null,
    page: 0,
    size: 12,
    sortBy: 'nombreCompleto',
    sortDir: 'asc'
  };

  constructor(
    private empleadoService: EmpleadoService,
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    this.cargarEmpleados();
  }

  cargarEmpleados() {
    this.cargando = true;
    
    const params: Record<string, any>= { ...this.filtros };
    // Limpiar parámetros vacíos
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null) {
        delete params[key];
      }
    });

    this.empleadoService.listarEmpleados(params).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.empleados = response.data.content || [];
          this.paginacion = response.data;
        }
        this.cargando = false;
      },
      error: () => {
        this.cargando = false;
        this.empleados = [];
      }
    });
  }

  buscar() {
    this.filtros.page = 0;
    this.cargarEmpleados();
  }

  limpiarFiltros() {
    this.filtros = {
      nombre: '',
      estado: '',
      salarioMin: null,
      page: 0,
      size: 12,
      sortBy: 'nombreCompleto',
      sortDir: 'asc'
    };
    this.cargarEmpleados();
  }

  cambiarPagina(page: number) {
    this.filtros.page = page;
    this.cargarEmpleados();
  }

  toggleDropdown(empleadoId: number) {
    this.dropdownAbierto = this.dropdownAbierto === empleadoId ? null : empleadoId;
  }

  cambiarEstado(empleado: Empleado, nuevoEstado: EstadoEmpleado) {
    this.empleadoService.cambiarEstado(empleado.id!, nuevoEstado).subscribe({
      next: (response) => {
        if (response.success) {
          this.notificationService.success('Estado Actualizado', 
            `El estado del empleado ha sido cambiado a ${nuevoEstado}`);
          this.cargarEmpleados();
        }
      }
    });
    this.dropdownAbierto = null;
  }

  abrirModalTransferencia(empleado: Empleado) {
    // TODO: Implementar modal de transferencia
    console.log('Transferir empleado:', empleado);
    this.dropdownAbierto = null;
  }

  abrirModalSalario(empleado: Empleado) {
    // TODO: Implementar modal de ajuste de salario
    console.log('Ajustar salario:', empleado);
    this.dropdownAbierto = null;
  }

  despedirEmpleado(empleado: Empleado) {
    if (confirm(`¿Estás seguro de despedir a ${empleado.nombreCompleto}?`)) {
      const motivo = prompt('Motivo del despido (opcional):') || 'No especificado';
      
      this.empleadoService.despedirEmpleado(empleado.id!, motivo).subscribe({
        next: (response) => {
          if (response.success) {
            this.notificationService.success('Empleado Despedido', 
              'El empleado ha sido despedido correctamente');
            this.cargarEmpleados();
          }
        }
      });
    }
    this.dropdownAbierto = null;
  }
}