import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Authentication } from '../services/authentication';

export const authGuard: CanActivateFn = (route, state) => {

  const authenticationService = inject(Authentication);
  const router = inject(Router);

  // Allow access if the user is authenticated
  if (authenticationService.isLoggedIn()) {
    return true;
  }

  // Redirect unauthenticated users to the login page
  return router.createUrlTree(['/login']);
};