import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ComunicacionService } from '../../../core/services/comunicacion-service';
import { Subscription } from 'rxjs';
import { AuthService } from '../../../core/services/auth-service';

@Component({
  selector: 'app-menu-principal',
  imports: [RouterLink],
  templateUrl: './menu-principal.html',
  styleUrl: './menu-principal.css',
})
export class MenuPrincipal implements OnInit, OnDestroy {
  
  estaLogueado:boolean;
  subcripcion:Subscription;
  usuario:string;
  rol:string;

  private _comunicacionService:ComunicacionService = inject(ComunicacionService);
  private _authService:AuthService = inject(AuthService);
  private _router:Router = inject(Router);

  ngOnInit(): void {
    this.subcripcion = this._comunicacionService.estadoLogin$.subscribe({
      next: (estado) => {
        this.estaLogueado = estado
      
        if (this.estaLogueado) {
          this.usuario = this._authService.getusuarioFromToken();
          this.rol = this._authService.getRolFromToken();
        }
      }
    });
  }

  ngOnDestroy(): void {
    this.subcripcion.unsubscribe();
  }

  logout(): void {
    this._authService.logout();
    this._comunicacionService.cambioLogin(false);
    this._router.navigate(["/"]);
    this.usuario = "";
    this.rol = "";
  }
}