import { Component, OnInit} from '@angular/core';
import { RouterModule } from '@angular/router';
import { GestionDatosService } from '../../services/gestion-datos.service';

@Component({
  selector: 'app-mensajes-directos-bandeja',
  imports: [RouterModule],
  templateUrl: './mensajes-directos-bandeja.component.html',
  styleUrls: ['./mensajes-directos-bandeja.component.scss']
})
export class MensajesDirectosBandejaComponent implements OnInit {

  usuarios: any = [];
  recientes: any = [];
  hayRecientes: boolean = false;
  idUsuario = sessionStorage.getItem('idUsuario');

  constructor(private gestionDatos: GestionDatosService) {}

  // Carga los usuarios
  ngOnInit(): void {

    // Todos los usuarios
    this.gestionDatos.getUsuarios().subscribe(
      (datos: any) => {
        this.usuarios = datos;
      }
    );

    // Chats recientes
    this.gestionDatos.getUsuariosBandeja().subscribe(
      (datos: any) => {
        if (datos.length !== 0) {
          this.hayRecientes = true;
          this.recientes = datos;
        }
      }
    );
  }
}