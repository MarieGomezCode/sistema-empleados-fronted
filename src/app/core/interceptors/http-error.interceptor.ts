// src/app/core/interceptors/http-error.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError } from 'rxjs/operators';
import { HttpErrorHandlerService } from '../services/http-error-handler.service';

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const errorHandler = inject(HttpErrorHandlerService);

  return next(req).pipe(
    catchError((error) => {
      return errorHandler.handleError(error);
    })
  );
};

