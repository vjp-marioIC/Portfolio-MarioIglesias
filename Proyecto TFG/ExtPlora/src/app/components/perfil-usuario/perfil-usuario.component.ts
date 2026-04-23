import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { IUsuario } from '../../interfaces/iusuario';
import { ISitio } from '../../interfaces/isitio';
import { TarjetaSitioComponent } from '../tarjeta-sitio/tarjeta-sitio.component';
import { Title } from '@angular/platform-browser';
import { GestionDatosService } from '../../services/gestion-datos.service';

@Component({
  selector: 'app-perfil-usuario',
  imports: [RouterModule, TarjetaSitioComponent],
  templateUrl: './perfil-usuario.component.html',
  styleUrls: ['./perfil-usuario.component.scss']
})

export class PerfilUsuarioComponent implements OnInit {
  // VARIABLES
  usuario: IUsuario | null = null;
  sitiosPublicados: ISitio[] = [];
  idPerfil: number | null = null;
  idUsuario = parseInt('' + sessionStorage.getItem('idUsuario'));
  sitios: ISitio[] = [];

  constructor(private route: ActivatedRoute, private gestionDatos: GestionDatosService, private titleService: Title) { }

  // Carga todos los datos
  ngOnInit(): void {
    this.idPerfil = Number(this.route.snapshot.paramMap.get('id'));

    // OBTENGO LOS DATOS DEL USUARIO
    this.gestionDatos.getUsuario(this.idPerfil).subscribe(
      (datos: any) => {
        this.usuario = {
          nombre: datos['nombre'],
          email: datos['email'],
          foto: datos['foto']
        };
      }
    );

    // OBTENGO LOS SITIOS DEL USUARIO
    this.gestionDatos.getSitiosUsuario(this.idPerfil).subscribe(
      (sitios: any) => {
        this.sitiosPublicados = sitios;
      }
    );

    // CAMBIO EL TÍTULO DE LA PESTAÑA
    this.titleService.setTitle('Perfil de Usuario');
  }
}