// src/app/features/departamentos/departamento-list/departamento-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DepartamentoService } from '../../../core/services/departamento.service';
import { Departamento } from '../../../models/departamento';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-departamento-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="departamento-list-container">
      <div class="header">
        <h2>Gestión de Departamentos</h2>
        <button class="btn-primary" routerLink="/departamentos/nuevo">
          <i class="fas fa-plus"></i> Nuevo Departamento
        </button>
      </div>

      <!-- Filtros -->
      <div class="filters-section">
        <div class="filters-grid">
          <input
            type="text"
            placeholder="Buscar departamento..."
            [(ngModel)]="filtroTexto"
            (keyup.enter)="buscar()"
            class="form-control"
          >
          
          <select [(ngModel)]="filtroActivo" class="form-control">
            <option value="">Todos</option>
            <option value="true">Activos</option>
            <option value="false">Inactivos</option>
          </select>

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
        <i class="fas fa-spinner fa-spin"></i> Cargando departamentos...
      </div>

      <!-- Lista de departamentos -->
      <div *ngIf="!cargando" class="departamentos-grid">
        <div 
          *ngFor="let departamento of departamentos" 
          class="departamento-card"
          [class.inactivo]="!departamento.activo"
        >
          <div class="departamento-header">
            <h3>{{ departamento.nombre }}</h3>
            <div class="badges">
              <span class="estado-badge" [class.activo]="departamento.activo" [class.inactivo]="!departamento.activo">
                {{ departamento.activo ? 'Activo' : 'Inactivo' }}
              </span>
            </div>
          </div>

          <div class="departamento-info">
            <p class="descripcion" *ngIf="departamento.descripcion">
              <i class="fas fa-info-circle"></i> {{ departamento.descripcion }}
            </p>
            
            <div class="stats">
              <div class="stat-item">
                <i class="fas fa-users"></i>
                <span>{{ obtenerCantidadEmpleados(departamento) }} empleados</span>
              </div>
              
              <div class="stat-item" *ngIf="departamento.presupuesto">
                <i class="fas fa-dollar-sign"></i>
                <span>{{ departamento.presupuesto | currency:'USD':'symbol':'1.0-0' }}</span>
              </div>
            </div>
          </div>

          <div class="departamento-actions">
            <button 
              class="btn-sm btn-primary" 
              [routerLink]="['/departamentos', departamento.id]"
              title="Ver detalles"
            >
              <i class="fas fa-eye"></i>
            </button>
            
            <button 
              class="btn-sm btn-secondary" 
              [routerLink]="['/departamentos', departamento.id, 'editar']"
              title="Editar"
            >
              <i class="fas fa-edit"></i>
            </button>

            <button 
              *ngIf="!departamento.activo"
              class="btn-sm btn-success" 
              (click)="activarDepartamento(departamento)"
              title="Activar"
            >
              <i class="fas fa-check"></i>
            </button>

            <button 
              *ngIf="departamento.activo"
              class="btn-sm btn-warning" 
              (click)="desactivarDepartamento(departamento)"
              title="Desactivar"
            >
              <i class="fas fa-pause"></i>
            </button>

            <button 
              class="btn-sm btn-danger" 
              (click)="eliminarDepartamento(departamento)"
              title="Eliminar"
            >
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Mensaje si no hay departamentos -->
      <div *ngIf="!cargando && departamentos.length === 0" class="empty-state">
        <i class="fas fa-building fa-3x"></i>
        <h3>No se encontraron departamentos</h3>
        <p>No hay departamentos que coincidan con los criterios de búsqueda.</p>
        <button class="btn-primary" routerLink="/departamentos/nuevo">
          Crear primer departamento
        </button>
      </div>
    </div>
  `,
  styleUrls: ['./departamento-list.component.scss']
})
export class DepartamentoListComponent implements OnInit {
  departamentos: Departamento[] = [];
  cargando = false;
  filtroTexto = '';
  filtroActivo = '';

  constructor(
    private departamentoService: DepartamentoService,
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    this.cargarDepartamentos();
  }

  cargarDepartamentos() {
    this.cargando = true;

    const params: any = {};
    if (this.filtroTexto) params.nombre = this.filtroTexto;
    if (this.filtroActivo !== '') params.activo = this.filtroActivo === 'true';

    this.departamentoService.listarDepartamentos(params).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.departamentos = response.data.content || [];
        }
        this.cargando = false;
      },
      error: () => {
        this.cargando = false;
        this.departamentos = [];
      }
    });
  }

  buscar() {
    this.cargarDepartamentos();
  }

  limpiarFiltros() {
    this.filtroTexto = '';
    this.filtroActivo = '';
    this.cargarDepartamentos();
  }

  obtenerCantidadEmpleados(departamento: Departamento): number {
    return departamento.empleados?.length || 0;
  }

  activarDepartamento(departamento: Departamento) {
    this.departamentoService.activarDepartamento(departamento.id!).subscribe({
      next: (response) => {
        if (response.success) {
          this.notificationService.success('Departamento Activado', 
            `${departamento.nombre} ha sido activado`);
          this.cargarDepartamentos();
        }
      }
    });
  }

  desactivarDepartamento(departamento: Departamento) {
    if (confirm(`¿Estás seguro de desactivar el departamento ${departamento.nombre}?`)) {
      this.departamentoService.desactivarDepartamento(departamento.id!).subscribe({
        next: (response) => {
          if (response.success) {
            this.notificationService.success('Departamento Desactivado', 
              `${departamento.nombre} ha sido desactivado`);
            this.cargarDepartamentos();
          }
        }
      });
    }
  }

  eliminarDepartamento(departamento: Departamento) {
    const mensaje = `¿Estás seguro de eliminar el departamento ${departamento.nombre}?\n\nEsta acción no se puede deshacer.`;
    
    if (confirm(mensaje)) {
      this.departamentoService.eliminarDepartamento(departamento.id!).subscribe({
        next: (response) => {
          if (response.success) {
            this.notificationService.success('Departamento Eliminado', 
              `${departamento.nombre} ha sido eliminado`);
            this.cargarDepartamentos();
          }
        }
      });
    }
  }
}