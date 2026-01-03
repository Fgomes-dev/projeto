import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './services/auth-service';

export const guardiaoGuard: CanActivateFn = (route, state) => {

  let podeAcesar = inject(AuthService).podeAcessar();

  if(!podeAcesar) {

    inject(Router).navigate(['hello-world']);

    return false
  }
  return true;
};
