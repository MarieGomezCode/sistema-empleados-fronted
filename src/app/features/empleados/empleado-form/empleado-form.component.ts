// src/app/features/empleados/empleado-form/empleado-form.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { EmpleadoService } from '../../../core/services/empleado.service';
import { DepartamentoService } from '../../../core/services/departamento.service';
import { Empleado } from '../../../models/empleado';
import { Departamento } from '../../../models/departamento';
import { NotificationService } from '../../../core/services/notification.service';
import { EstadoEmpleado } from '../../../models/estado-empleado';
@Component({
  selector: 'app-empleado-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="empleado-form-container">
      <div class="form-header">
        <h2>{{ esEdicion ? 'Editar' : 'Nuevo' }} Empleado</h2>
        <button class="btn-outline" (click)="volver()">
          <i class="fas fa-arrow-left"></i> Volver
        </button>
      </div>

      <form [formGroup]="empleadoForm" (ngSubmit)="onSubmit()" class="empleado-form">
        <div class="form-grid">
          <!-- Información Personal -->
          <div class="form-section">
            <h3>Información Personal</h3>
            
            <div class="form-group">
              <label for="nombreCompleto">Nombre Completo *</label>
              <input
                id="nombreCompleto"
                type="text"
                formControlName="nombreCompleto"
                class="form-control"
                [class.error]="empleadoForm.get('nombreCompleto')?.invalid && empleadoForm.get('nombreCompleto')?.touched"
              >
              <div *ngIf="empleadoForm.get('nombreCompleto')?.invalid && empleadoForm.get('nombreCompleto')?.touched" 
                   class="error-message">
                El nombre completo es requerido
              </div>
            </div>

            <div class="form-group">
              <label for="email">Email *</label>
              <input
                id="email"
                type="email"
                formControlName="email"
                class="form-control"
                [class.error]="empleadoForm.get('email')?.invalid && empleadoForm.get('email')?.touched"
              >
              <div *ngIf="empleadoForm.get('email')?.invalid && empleadoForm.get('email')?.touched" 
                   class="error-message">
                <span *ngIf="empleadoForm.get('email')?.errors?.['required']">El email es requerido</span>
                <span *ngIf="empleadoForm.get('email')?.errors?.['email']">El formato del email no es válido</span>
              </div>
            </div>

            <div class="form-group">
              <label for="telefono">Teléfono</label>
              <input
                id="telefono"
                type="tel"
                formControlName="telefono"
                class="form-control"
              >
            </div>
          </div>

          <!-- Información Laboral -->
          <div class="form-section">
            <h3>Información Laboral</h3>
            
            <div class="form-group">
              <label for="cargo">Cargo *</label>
              <input
                id="cargo"
                type="text"
                formControlName="cargo"
                class="form-control"
                [class.error]="empleadoForm.get('cargo')?.invalid && empleadoForm.get('cargo')?.touched"
              >
              <div *ngIf="empleadoForm.get('cargo')?.invalid && empleadoForm.get('cargo')?.touched" 
                   class="error-message">
                El cargo es requerido
              </div>
            </div>

            <div class="form-group">
              <label for="departamento">Departamento *</label>
              <select
                id="departamento"
                formControlName="departamentoId"
                class="form-control"
                [class.error]="empleadoForm.get('departamentoId')?.invalid && empleadoForm.get('departamentoId')?.touched"
              >
                <option value="">Seleccionar departamento</option>
                <option *ngFor="let dept of departamentos" [value]="dept.id">
                  {{ dept.nombre }}
                </option>
              </select>
              <div *ngIf="empleadoForm.get('departamentoId')?.invalid && empleadoForm.get('departamentoId')?.touched" 
                   class="error-message">
                El departamento es requerido
              </div>
            </div>

            <div class="form-group">
              <label for="salario">Salario *</label>
              <input
                id="salario"
                type="number"
                formControlName="salario"
                class="form-control"
                min="0"
                step="0.01"
                [class.error]="empleadoForm.get('salario')?.invalid && empleadoForm.get('salario')?.touched"
              >
              <div *ngIf="empleadoForm.get('salario')?.invalid && empleadoForm.get('salario')?.touched" 
                   class="error-message">
                <span *ngIf="empleadoForm.get('salario')?.errors?.['required']">El salario es requerido</span>
                <span *ngIf="empleadoForm.get('salario')?.errors?.['min']">El salario debe ser mayor a 0</span>
              </div>
            </div>

            <div class="form-group">
              <label for="fechaContratacion">Fecha de Contratación *</label>
              <input
                id="fechaContratacion"
                type="date"
                formControlName="fechaContratacion"
                class="form-control"
                [class.error]="empleadoForm.get('fechaContratacion')?.invalid && empleadoForm.get('fechaContratacion')?.touched"
              >
              <div *ngIf="empleadoForm.get('fechaContratacion')?.invalid && empleadoForm.get('fechaContratacion')?.touched" 
                   class="error-message">
                La fecha de contratación es requerida
              </div>
            </div>

            <div class="form-group" *ngIf="esEdicion">
              <label for="estado">Estado</label>
              <select
                id="estado"
                formControlName="estado"
                class="form-control"
              >
                <option *ngFor="let estado of estadosEmpleado" [value]="estado">
                  {{ estado }}
                </option>
              </select>
            </div>
          </div>
        </div>

        <!-- Botones -->
        <div class="form-actions">
          <button type="button" class="btn-outline" (click)="volver()">
            Cancelar
          </button>
          <button 
            type="submit" 
            class="btn-primary" 
            [disabled]="empleadoForm.invalid || guardando"
          >
            <i *ngIf="guardando" class="fas fa-spinner fa-spin"></i>
            {{ guardando ? 'Guardando...' : (esEdicion ? 'Actualizar' : 'Crear') }} Empleado
          </button>
        </div>
      </form>
    </div>
  `,
  styleUrls: ['./empleado-form.component.scss']
})
export class EmpleadoFormComponent implements OnInit {
  empleadoForm: FormGroup;
  esEdicion = false;
  empleadoId?: number;
  guardando = false;
  departamentos: Departamento[] = [];
  estadosEmpleado = Object.values(EstadoEmpleado);

  constructor(
    private fb: FormBuilder,
    private empleadoService: EmpleadoService,
    private departamentoService: DepartamentoService,
    private notificationService: NotificationService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.empleadoForm = this.crearFormulario();
  }

  ngOnInit() {
    this.cargarDepartamentos();
    
    this.empleadoId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.empleadoId) {
      this.esEdicion = true;
      this.cargarEmpleado();
    }
  }

  private crearFormulario(): FormGroup {
    return this.fb.group({
      nombreCompleto: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: [''],
      cargo: ['', Validators.required],
      departamentoId: ['', Validators.required],
      salario: ['', [Validators.required, Validators.min(0.01)]],
      fechaContratacion: ['', Validators.required],
      estado: [EstadoEmpleado.ACTIVO]
    });
  }

  cargarDepartamentos() {
    this.departamentoService.listarDepartamentosActivos().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.departamentos = response.data;
        }
      },
      error: () => {
        this.notificationService.error('Error', 'No se pudieron cargar los departamentos');
      }
    });
  }

  cargarEmpleado() {
    if (!this.empleadoId) return;

    this.empleadoService.obtenerEmpleado(this.empleadoId).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          const empleado = response.data;
          this.empleadoForm.patchValue({
            nombreCompleto: empleado.nombreCompleto,
            email: empleado.email,
            telefono: empleado.telefono,
            cargo: empleado.cargo,
            departamentoId: empleado.departamento.id,
            salario: empleado.salario,
            fechaContratacion: empleado.fechaContratacion,
            estado: empleado.estado
          });
        }
      },
      error: () => {
        this.notificationService.error('Error', 'No se pudo cargar el empleado');
        this.volver();
      }
    });
  }

  onSubmit() {
    if (this.empleadoForm.invalid) {
      this.empleadoForm.markAllAsTouched();
      return;
    }

    this.guardando = true;
    const formValue = this.empleadoForm.value;

    // Buscar el departamento completo
    const departamento = this.departamentos.find(d => d.id === Number(formValue.departamentoId));
    
    const empleado: Empleado = {
      nombreCompleto: formValue.nombreCompleto,
      email: formValue.email,
      telefono: formValue.telefono,
      cargo: formValue.cargo,
      departamento: departamento!,
      salario: Number(formValue.salario),
      fechaContratacion: formValue.fechaContratacion,
      estado: formValue.estado
    };

    const operacion = this.esEdicion 
      ? this.empleadoService.actualizarEmpleado(this.empleadoId!, empleado)
      : this.empleadoService.crearEmpleado(empleado);

    operacion.subscribe({
      next: (response) => {
        if (response.success) {
          const mensaje = this.esEdicion ? 'actualizado' : 'creado';
          this.notificationService.success('Éxito', `Empleado ${mensaje} correctamente`);
          this.volver();
        }
        this.guardando = false;
      },
      error: () => {
        this.guardando = false;
      }
    });
  }

  volver() {
    this.router.navigate(['/empleados']);
  }
}