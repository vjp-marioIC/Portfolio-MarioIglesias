import { Component, Input } from '@angular/core';
import { EurosPipe } from "../../pipes/euros-pipe";
import { ParentesisPipe } from "../../pipes/parentesis-pipe";
import { RouterLink } from '@angular/router';
import { CarouselFicha } from "../carousel-ficha/carousel-ficha";
import { Inmueble } from '../../../core/models/entities';
import { UsuarioDataYState } from '../../../core/models/auxiliars';
import { BotonAdmin } from "../boton-admin/boton-admin";
import { CorazonFavoritos } from "../corazon-favoritos/corazon-favoritos";

@Component({
  selector: 'app-ficha-inmueble',
  imports: [EurosPipe, ParentesisPipe, RouterLink, CarouselFicha, BotonAdmin, CorazonFavoritos],
  templateUrl: './ficha-inmueble.html',
  styleUrl: './ficha-inmueble.css',
})
export class FichaInmueble {
  @Input() datos:Inmueble;
  @Input() datosUsuario:UsuarioDataYState;
}
