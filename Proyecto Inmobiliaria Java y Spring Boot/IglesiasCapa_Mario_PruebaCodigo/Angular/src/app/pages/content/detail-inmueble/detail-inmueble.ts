import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { InmuebleService } from '../../../core/services/inmueble-service';
import { ActivatedRoute, Router } from '@angular/router';
import { ComunicacionService } from '../../../core/services/comunicacion-service';
import { AuthService } from '../../../core/services/auth-service';
import { Subscription } from 'rxjs';
import { Inmueble } from '../../../core/models/entities';
import { URL_IMAGEN_INMUEBLE } from '../../../core/environments/globals';
import { UsuarioDataYState } from '../../../core/models/auxiliars';
import { Preloader } from "../../../shared/components/preloader/preloader";
import { ParentesisPipe } from "../../../shared/pipes/parentesis-pipe";
import { CarouselFicha } from "../../../shared/components/carousel-ficha/carousel-ficha";
import { EurosPipe } from "../../../shared/pipes/euros-pipe";
import { MetrosCuadradosPipe } from "../../../shared/pipes/metros-cuadrados-pipe";
import { MinusculasPipe } from "../../../shared/pipes/minusculas-pipe";
import { AmuebladoPipe } from "../../../shared/pipes/amueblado-pipe";
import { PlazasPipe } from "../../../shared/pipes/plazas-pipe";
import { SiNoPipe } from "../../../shared/pipes/si-no-pipe";
import { CorazonFavoritos } from "../../../shared/components/corazon-favoritos/corazon-favoritos";
import { BotonAdmin } from "../../../shared/components/boton-admin/boton-admin";

@Component({
  selector: 'app-detail-inmueble',
  imports: [Preloader, ParentesisPipe, CarouselFicha, EurosPipe, MetrosCuadradosPipe, MinusculasPipe, AmuebladoPipe, PlazasPipe, SiNoPipe, CorazonFavoritos, BotonAdmin],
  templateUrl: './detail-inmueble.html',
  styleUrl: './detail-inmueble.css',
})
export class DetailInmueble implements OnInit, OnDestroy {

  /////////////////////////////////////////////////
  nFases: number = 1;
  cargaCompletada: boolean = false;
  fasesCargadas: number = 0;
  /////////////////////////////////////////////////

  private _inmuebleService: InmuebleService = inject(InmuebleService);
  private _router: Router = inject(Router);
  private _route: ActivatedRoute = inject(ActivatedRoute);
  private _comunicacionService: ComunicacionService = inject(ComunicacionService);
  private _authService: AuthService = inject(AuthService);

  id: number;
  suscripcion: Subscription;
  suscripcion2: Subscription;
  datos: Inmueble;
  urlImagen: string = URL_IMAGEN_INMUEBLE;

  datosUsuarioYEstado: UsuarioDataYState = {
    logueado: false,
    id: 0,
    rol: ""
  }

  ngOnInit(): void {
    this.getDatos();
  }

  ngOnDestroy(): void {
    this.suscripcion.unsubscribe(); // De esta forma destruimos el Observable Hot liberando memoria
    this.suscripcion2.unsubscribe();
  }

  getDatos(): void {
    this.suscripcion = this._route.params.subscribe({

      next: (params) => { this.id = params['id'] }
    }); // Observable Hot. Es necesario darle un tratamiento de destrucción cuando el componente se desmonte


    this.suscripcion2 = this._comunicacionService.estadoLogin$.subscribe({
      next: (datos) => {
        this.datosUsuarioYEstado.id = this._authService.getIdUsuarioFromToken()!;
        this.datosUsuarioYEstado.rol = this._authService.getRolFromToken();
        this.datosUsuarioYEstado.logueado = datos;
      }
    });

    this._inmuebleService.getInmueble(this.id).subscribe({
      next: (datos) => {
        this.datos = datos;
      },
      error: (error) => { },
      complete: () => { this.faseCarga() }
    });
  }

  ///////////////////////////////////////////////////////
  faseCarga(): void {
    this.fasesCargadas++;

    if (this.fasesCargadas == this.nFases) {
      this.cargaCompletada = true;
    }
  }
  //////////////////////////////////////////////////////
}