import { Component, OnInit, Input } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { ISitio } from '../../interfaces/isitio';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { GestionDatosService } from '../../services/gestion-datos.service';

@Component({
  selector: 'app-tarjeta-sitio',
  imports: [RouterModule, FormsModule, DatePipe, RouterLink],
  templateUrl: './tarjeta-sitio.component.html',
  styleUrls: ['./tarjeta-sitio.component.scss']
})

export class TarjetaSitioComponent implements OnInit {

  // Atributos
  @Input() sitio: ISitio | any;
  idUsuario: number | null = null;
  like = false;

  // Atributos de comentarios
  nuevoComentario: string = '';
  comentarios: any = [];
  mostrarComentarios = false;

  // Inicializa el servicio de gestión de datos
  constructor(private gestionDatos: GestionDatosService) {}

  // Se ejecuta al inicio del componente
  ngOnInit(): void {
    const idUsuario = sessionStorage.getItem('idUsuario');

    if (idUsuario) {
      this.idUsuario = parseInt(idUsuario);
    }

    this.cargarComentarios();
  }

  // Carga los comentarios de un sitio
  cargarComentarios() {
    this.gestionDatos.getComentarios(this.sitio.id).subscribe(
      (datos: any) => {
        
        if (datos['error']) {
          alert(datos['error']);
        } else {
          this.comentarios = datos;
        }
      }
    );
  }

  // Añade un comentario a un sitio
  publicarComentario() {
    if (this.idUsuario === null || !this.nuevoComentario.trim()) {
      alert('Error: No estás registrado');
      return; // Evita publicar si no hay usuario o el comentario está vacío
    }
  
    // Creamos un nuevo comentario
    const nuevoComentario = {
      texto: this.nuevoComentario.trim(),
      idSitio: this.sitio.id,
      claveSesion: sessionStorage.getItem('sesion')
    };

    // Añade el comentario a la base de datos
    this.gestionDatos.postComentario(nuevoComentario).subscribe(
      (datos: any) => {

        if (datos['error']) {
          alert(datos['error']);
        } else {
          console.log(datos['OK']);
        }
      }
    );
  
    this.nuevoComentario = ''; // Limpiamos el campo de texto

    // Recarga la página para cargar los comentarios de nuevo
    window.location.reload();
  }

  // Elimina un sitio
  eliminarSitio(id: number) {
    if (confirm('¿Estás seguro de que quieres eliminar este sitio?')) {
      this.gestionDatos.deleteSitio(id).subscribe(
        (datos: any) => {

          if (datos['error']) {
            alert(datos['error']);
          } else {
            console.log(datos['OK']);

            // Recarga la página para no mostrar el sitio
            window.location.reload();
          }
        }
      );
    }
  }

  // Da me gusta al sitio
  meGusta() {
    this.like = !this.like;

    if (this.like) {
      this.gestionDatos.putSitioLike(this.sitio.id).subscribe(
        (datos: any) => {
  
          if (datos['error']) {
            alert(datos['error']);
          } else {
            console.log(datos['OK']);
          }
        }
      );
    }
  }
}