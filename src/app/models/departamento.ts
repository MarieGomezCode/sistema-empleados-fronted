import { Empleado } from "./empleado";
export interface Departamento {
  id?: number;
  nombre: string;
  descripcion?: string;
  presupuesto?: number;
  activo: boolean;
  empleados?: Empleado[];
  fechaCreacion?: string;
  fechaActualizacion?: string;
  creadoPor?: string;
  actualizadoPor?: string;
}