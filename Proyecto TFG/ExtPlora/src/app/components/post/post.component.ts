import { Component, Input, OnInit } from '@angular/core';
import { ComentarioPostComponent } from '../comentario-post/comentario-post.component';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { GestionDatosService } from '../../services/gestion-datos.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-post',
  imports: [ComentarioPostComponent, FormsModule, DatePipe, RouterLink],
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.scss']
})
export class PostComponent implements OnInit {
  // VARIABLES
  @Input() post!: any;
  comentariosPost: any = [];

  nuevoComentario: string = '';

  constructor(private gestionDatos: GestionDatosService) {}

  // Obtiene todos los comentarios del post
  ngOnInit(): void {
    this.gestionDatos.getComentariosPost(this.post.id).subscribe(
      (datos: any) => {
        if (datos['error']) {
          alert(datos['error']);
        } else {
          this.comentariosPost = datos;
        }
      }
    );
  }

  // MÉTODO PARA AGREGAR UN NUEVO COMENTARIO AL POST
  agregarComentario() {
    let comentarioPost = {
      texto: this.nuevoComentario,
      idPost: this.post.id,
      claveSesion: sessionStorage.getItem('sesion')
    };

    // Sube el comentario a la base de datos
    this.gestionDatos.postComentarioPost(comentarioPost).subscribe(
      (datos: any) => {
        if (datos['error']) {
          alert(datos['error']);
        } else {
          console.log(datos['OK']);
        }
      }
    );

    // Recarga la página para mostrar el comentario
    window.location.reload();

    this.nuevoComentario = '';
  }
}