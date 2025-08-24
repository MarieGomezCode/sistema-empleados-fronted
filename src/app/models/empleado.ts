import { EstadoEmpleado } from './estado-empleado';
import { Departamento } from './departamento';

export interface Empleado {
  id?: number;
  nombreCompleto: string;
  email: string;
  telefono?: string;
  fechaContratacion: string; // ISO date string
  salario: number;
  cargo: string;
  estado: EstadoEmpleado;
  departamento: Departamento;
  fechaCreacion?: string;
  fechaActualizacion?: string;
  creadoPor?: string;
  actualizadoPor?: string;
}