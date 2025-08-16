// src/app/guards/role.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const expectedRoles = route.data['roles'] as string[];
  const role = authService.getUserRole();

  if (expectedRoles.includes(role ?? '')) {
    return true;
  }

  router.navigate(['/sidebar']);
  return false;
};
