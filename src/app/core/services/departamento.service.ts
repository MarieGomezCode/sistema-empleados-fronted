// src/app/core/services/departamento.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Departamento } from '../../models/departamento';
import { ApiResponse,  } from '../../models/api-response';
import { PaginatedResponse } from '../../models/pagination';

@Injectable({
  providedIn: 'root'
})
export class DepartamentoService {
  private readonly apiUrl = `${environment.apiUrl}/departamentos`;

  constructor(private http: HttpClient) {}

  // ============= CRUD BÁSICO =============

  crearDepartamento(departamento: Departamento): Observable<ApiResponse<Departamento>> {
    return this.http.post<ApiResponse<Departamento>>(this.apiUrl, departamento);
  }

  obtenerDepartamento(id: number): Observable<ApiResponse<Departamento>> {
    return this.http.get<ApiResponse<Departamento>>(`${this.apiUrl}/${id}`);
  }

  actualizarDepartamento(id: number, departamento: Departamento): Observable<ApiResponse<Departamento>> {
    return this.http.put<ApiResponse<Departamento>>(`${this.apiUrl}/${id}`, departamento);
  }

  activarDepartamento(id: number): Observable<ApiResponse<Departamento>> {
    return this.http.patch<ApiResponse<Departamento>>(`${this.apiUrl}/${id}/activar`, {});
  }

  desactivarDepartamento(id: number): Observable<ApiResponse<Departamento>> {
    return this.http.patch<ApiResponse<Departamento>>(`${this.apiUrl}/${id}/desactivar`, {});
  }

  eliminarDepartamento(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }

  // ============= CONSULTAS Y LISTADOS =============

  listarDepartamentos(params: any = {}): Observable<ApiResponse<PaginatedResponse<Departamento>>> {
    let httpParams = new HttpParams();
    
    Object.keys(params).forEach(key => {
      if (params[key] !== null && params[key] !== undefined) {
        httpParams = httpParams.set(key, params[key].toString());
      }
    });

    return this.http.get<ApiResponse<PaginatedResponse<Departamento>>>(this.apiUrl, { params: httpParams });
  }

  listarDepartamentosActivos(): Observable<ApiResponse<Departamento[]>> {
    return this.http.get<ApiResponse<Departamento[]>>(`${this.apiUrl}/activos`);
  }

  buscarDepartamentos(texto: string): Observable<ApiResponse<Departamento[]>> {
    const params = new HttpParams().set('texto', texto);
    return this.http.get<ApiResponse<Departamento[]>>(`${this.apiUrl}/buscar`, { params });
  }

  obtenerDepartamentosConEmpleados(): Observable<ApiResponse<Departamento[]>> {
    return this.http.get<ApiResponse<Departamento[]>>(`${this.apiUrl}/con-empleados`);
  }

  ajustarPresupuesto(id: number, presupuesto: number): Observable<ApiResponse<Departamento>> {
    return this.http.patch<ApiResponse<Departamento>>(`${this.apiUrl}/${id}/presupuesto`, { presupuesto });
  }

  obtenerEstadisticas(): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/estadisticas`);
  }

  verificarNombre(nombre: string): Observable<ApiResponse<{ existe: boolean }>> {
    const params = new HttpParams().set('nombre', nombre);
    return this.http.get<ApiResponse<{ existe: boolean }>>(`${this.apiUrl}/verificar-nombre`, { params });
  }
}