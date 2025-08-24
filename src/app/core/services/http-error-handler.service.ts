// src/app/core/services/http-error-handler.service.ts
import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { NotificationService } from './notification.service';

@Injectable({
  providedIn: 'root'
})
export class HttpErrorHandlerService {

  constructor(private notificationService: NotificationService) {}

  handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Ha ocurrido un error inesperado';
    let title = 'Error';

    if (error.error instanceof ErrorEvent) {
      // Error del cliente
      errorMessage = error.error.message;
      title = 'Error de Conexión';
    } else {
      // Error del servidor
      switch (error.status) {
        case 400:
          title = 'Datos Inválidos';
          errorMessage = error.error?.message || 'Los datos enviados no son válidos';
          break;
        case 401:
          title = 'No Autorizado';
          errorMessage = 'No tienes permisos para realizar esta acción';
          break;
        case 403:
          title = 'Acceso Denegado';
          errorMessage = 'No tienes permisos suficientes';
          break;
        case 404:
          title = 'No Encontrado';
          errorMessage = 'El recurso solicitado no existe';
          break;
        case 409:
          title = 'Conflicto';
          errorMessage = error.error?.message || 'Ya existe un registro con esos datos';
          break;
        case 500:
          title = 'Error del Servidor';
          errorMessage = 'Error interno del servidor';
          break;
        default:
          title = `Error ${error.status}`;
          errorMessage = error.error?.message || errorMessage;
      }
    }

    this.notificationService.error(title, errorMessage);
    return throwError(() => error);
  }
}