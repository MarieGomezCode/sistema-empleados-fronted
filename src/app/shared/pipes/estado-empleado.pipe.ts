// src/app/shared/pipes/estado-empleado.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';
import { EstadoEmpleado } from '../../models/estado-empleado';

@Pipe({
  name: 'estadoEmpleado',
  standalone: true
})
export class EstadoEmpleadoPipe implements PipeTransform {
  
  private estadosMap = {
    [EstadoEmpleado.ACTIVO]: { label: 'Activo', class: 'success' },
    [EstadoEmpleado.INACTIVO]: { label: 'Inactivo', class: 'secondary' },
    [EstadoEmpleado.SUSPENDIDO]: { label: 'Suspendido', class: 'warning' },
    [EstadoEmpleado.VACACIONES]: { label: 'En Vacaciones', class: 'info' },
    [EstadoEmpleado.LICENCIA]: { label: 'En Licencia', class: 'light' },
    [EstadoEmpleado.DESPEDIDO]: { label: 'Despedido', class: 'danger' }
  };

  transform(estado: EstadoEmpleado, tipo: 'label' | 'class' = 'label'): string {
    const estadoInfo = this.estadosMap[estado];
    return estadoInfo ? estadoInfo[tipo] : estado;
  }
}