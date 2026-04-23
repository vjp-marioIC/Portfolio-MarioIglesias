import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  /* Valida la sesión, no es seguro al ser validación desde el cliente,
  solo es estético y toda la información privada tiene validación por
  parte del servidor */
  canActivate(): boolean {
    const sesion = sessionStorage.getItem('sesion');

    // Si la sesión no existe, redirecciona a la página principal
    if (sesion !== null) {

      // Si la sesión existe pero no cumple el formato del hash, redirecciona también
      if (sesion.startsWith('$2y$10$') && sesion.length === 60) {
        return true;
      } else {
        this.router.navigate(['/']);
        return false;
      }
      
    } else {
      this.router.navigate(['/']);
      return false;
    }
  }
}