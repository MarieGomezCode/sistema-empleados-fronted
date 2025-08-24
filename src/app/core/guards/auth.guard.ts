
// src/app/core/guards/auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // TODO: Implementar lógica de autenticación real
  // Por ahora, siempre permite el acceso
  const isAuthenticated = true; // Cambiar por verificación real

  if (!isAuthenticated) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};