import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IUsuario } from '../../interfaces/iusuario';
import { IMensaje } from '../../interfaces/imensaje';
import { GestionDatosService } from '../../services/gestion-datos.service';

@Component({
  selector: 'app-mensaje-directo-chat',
  imports: [FormsModule, RouterLink],
  templateUrl: './mensaje-directo-chat.component.html',
  styleUrls: ['./mensaje-directo-chat.component.scss']
})
export class MensajeDirectoChatComponent implements OnInit {
  receptorId!: number; // ID del usuario con el que estás chateando
  idUsuario = parseInt('' + sessionStorage.getItem('idUsuario'));
  mensajes: IMensaje[] = [];
  nuevoMensaje: string = '';
  receptor!: IUsuario;

  constructor(private route: ActivatedRoute, private gestionDatos: GestionDatosService) { }

  enviarMensaje() {
    if (this.nuevoMensaje.trim()) {
      let nuevo = {
        texto: this.nuevoMensaje,
        idUsuario: this.idUsuario,
        idReceptor: this.receptorId,
        claveSesion: ''
      };

      this.mensajes.push(nuevo);

      nuevo.claveSesion = '' + sessionStorage.getItem('sesion');

      // Sube el mensaje a la base de datos
      this.gestionDatos.postMensaje(nuevo).subscribe(
        (datos: any) => {
          if (datos['error']) {
            alert(datos['error']);
          } else {
            console.log(datos['OK']);
          }
        }
      );

      this.nuevoMensaje = '';
    }
  }

  esMio(mensaje: IMensaje): boolean {
    return mensaje.idUsuario === this.idUsuario;
  }

  // Carga los mensajes
  ngOnInit(): void {
    this.receptorId = Number(this.route.snapshot.paramMap.get('id'));

    // Carga el usuario receptor
    this.gestionDatos.getUsuario(this.receptorId).subscribe(
      (datos: any) => {
        this.receptor = datos;
      }
    );

    // Carga los mensajes
    this.gestionDatos.getMensajes(this.receptorId).subscribe(
      (datos: any) => {
        this.mensajes = datos;
      }
    );
  }
}