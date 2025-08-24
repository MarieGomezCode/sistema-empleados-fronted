// src/app/core/services/empleado.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Empleado } from '../../models/empleado';
import { ApiResponse } from '../../models/api-response';
import { EstadoEmpleado } from '../../models/estado-empleado';
import { PaginatedResponse } from '../../models/pagination';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {
  private readonly apiUrl = `${environment.apiUrl}/empleados`;

  constructor(private http: HttpClient) {}

  // ============= CRUD BÁSICO =============
  
  crearEmpleado(empleado: Empleado): Observable<ApiResponse<Empleado>> {
    return this.http.post<ApiResponse<Empleado>>(this.apiUrl, empleado);
  }

  obtenerEmpleado(id: number): Observable<ApiResponse<Empleado>> {
    return this.http.get<ApiResponse<Empleado>>(`${this.apiUrl}/${id}`);
  }

  actualizarEmpleado(id: number, empleado: Empleado): Observable<ApiResponse<Empleado>> {
    return this.http.put<ApiResponse<Empleado>>(`${this.apiUrl}/${id}`, empleado);
  }

  cambiarEstado(id: number, estado: EstadoEmpleado): Observable<ApiResponse<Empleado>> {
    return this.http.patch<ApiResponse<Empleado>>(`${this.apiUrl}/${id}/estado`, { estado });
  }

  despedirEmpleado(id: number, motivo: string): Observable<ApiResponse<Empleado>> {
    return this.http.patch<ApiResponse<Empleado>>(`${this.apiUrl}/${id}/despedir`, { motivo });
  }

  // ============= CONSULTAS Y LISTADOS =============

  listarEmpleados(params: any = {}): Observable<ApiResponse<PaginatedResponse<Empleado>>> {
    let httpParams = new HttpParams();
    
    Object.keys(params).forEach(key => {
      if (params[key] !== null && params[key] !== undefined) {
        httpParams = httpParams.set(key, params[key].toString());
      }
    });

    return this.http.get<ApiResponse<PaginatedResponse<Empleado>>>(this.apiUrl, { params: httpParams });
  }

  listarEmpleadosActivos(): Observable<ApiResponse<Empleado[]>> {
    return this.http.get<ApiResponse<Empleado[]>>(`${this.apiUrl}/activos`);
  }

  listarEmpleadosPorEstado(estado: EstadoEmpleado): Observable<ApiResponse<Empleado[]>> {
    return this.http.get<ApiResponse<Empleado[]>>(`${this.apiUrl}/por-estado/${estado}`);
  }

  listarEmpleadosPorDepartamento(departamentoId: number): Observable<ApiResponse<Empleado[]>> {
    return this.http.get<ApiResponse<Empleado[]>>(`${this.apiUrl}/por-departamento/${departamentoId}`);
  }

  buscarEmpleadosPorNombre(nombre: string): Observable<ApiResponse<Empleado[]>> {
    const params = new HttpParams().set('nombre', nombre);
    return this.http.get<ApiResponse<Empleado[]>>(`${this.apiUrl}/buscar-nombre`, { params });
  }

  buscarEmpleados(texto: string): Observable<ApiResponse<Empleado[]>> {
    const params = new HttpParams().set('texto', texto);
    return this.http.get<ApiResponse<Empleado[]>>(`${this.apiUrl}/buscar`, { params });
  }

  // ============= OPERACIONES DE NEGOCIO =============

  transferirEmpleado(id: number, departamentoId: number): Observable<ApiResponse<Empleado>> {
    return this.http.patch<ApiResponse<Empleado>>(`${this.apiUrl}/${id}/transferir`, { departamentoId });
  }

  ajustarSalario(id: number, salario: number, motivo: string): Observable<ApiResponse<Empleado>> {
    return this.http.patch<ApiResponse<Empleado>>(`${this.apiUrl}/${id}/salario`, { salario, motivo });
  }

  promoverEmpleado(id: number, cargo: string, salario?: number): Observable<ApiResponse<Empleado>> {
    const body: any = { cargo };
    if (salario) body.salario = salario;
    return this.http.patch<ApiResponse<Empleado>>(`${this.apiUrl}/${id}/promover`, body);
  }

  // ============= CONSULTAS AVANZADAS =============

  obtenerPorRangoSalarial(min: number, max: number): Observable<ApiResponse<Empleado[]>> {
    const params = new HttpParams().set('min', min.toString()).set('max', max.toString());
    return this.http.get<ApiResponse<Empleado[]>>(`${this.apiUrl}/rango-salarial`, { params });
  }

  obtenerElegiblesParaPromocion(): Observable<ApiResponse<Empleado[]>> {
    return this.http.get<ApiResponse<Empleado[]>>(`${this.apiUrl}/elegibles-promocion`);
  }

  obtenerEstadisticas(): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/estadisticas`);
  }

  verificarEmail(email: string): Observable<ApiResponse<{ existe: boolean }>> {
    const params = new HttpParams().set('email', email);
    return this.http.get<ApiResponse<{ existe: boolean }>>(`${this.apiUrl}/verificar-email`, { params });
  }
}