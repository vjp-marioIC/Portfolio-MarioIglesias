import { Component, OnInit } from '@angular/core';
import { PostComponent } from '../post/post.component';
import { IPost } from '../../interfaces/ipost';
import { FormsModule } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { GestionDatosService } from '../../services/gestion-datos.service';

@Component({
  selector: 'app-foro',
  imports: [PostComponent, FormsModule],
  templateUrl: './foro.component.html',
  styleUrls: ['./foro.component.scss']
})
export class ForoComponent implements OnInit {
  // Atributos
  posts: IPost[] = [];
  nuevoPost: string = '';
  nuevaDescripcion: string = '';

  // Inicializa los servicios
  constructor(private titleService: Title, private gestionDatos: GestionDatosService) {}

  // Se ejecuta al inicio del componente
  ngOnInit(): void {

    // Carga los posts del foro
    this.gestionDatos.getPosts().subscribe(
      (datos: any) => {
        this.posts = datos;
      }
    );

    // CAMBIO EL TÍTULO DE LA PESTAÑA
    this.titleService.setTitle('Foro');
  }

  // MÉTODO PARA CREAR UN NUEVO POST
  crearPost() {
    let post = {
      nombre: this.nuevoPost,
      texto: this.nuevaDescripcion,
      claveSesion: sessionStorage.getItem('sesion')
    };

    // Sube el post a la base de datos
    this.gestionDatos.crearPost(post).subscribe(
      (datos: any) => {
        if (datos['error']) {
          alert(datos['error']);
        } else {
          console.log(datos['OK']);
        }
      }
    );
    
    // Vacío campos
    this.nuevoPost = '';
    this.nuevaDescripcion = '';

    // Recarga la página para mostrar el post
    window.location.reload();
  }
}