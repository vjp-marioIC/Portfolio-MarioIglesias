import { Component, Input } from '@angular/core';
import { Location } from '@angular/common';
import { RouterLink, RouterModule } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { ISitio } from '../../interfaces/isitio';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { Title } from '@angular/platform-browser';
import { GestionDatosService } from '../../services/gestion-datos.service';
import * as L from 'leaflet';

@Component({
  selector: 'app-detalles-sitio',
  imports: [RouterModule, FormsModule, DatePipe, RouterLink],
  templateUrl: './detalles-sitio.component.html',
  styleUrls: ['./detalles-sitio.component.scss']
})

export class DetallesSitioComponent {

  // Atributos
  @Input() sitio: ISitio | any;
  idUsuario: string | null = null;

  mapaDetalles: any;
  marcadorUbicacion: any;

  nuevoComentario: string = '';
  comentarios: any = [];

  // Inicializa los servicios
  constructor(private location: Location, private route: ActivatedRoute, private gestionDatos: GestionDatosService, private titleService: Title) { };

  // Se ejecuta al inicio del componente
  ngOnInit(): void {

    // Carga el id del usuario
    this.idUsuario = sessionStorage.getItem('idUsuario');

    // Obtiene el id de la URL
    let id = Number(this.route.snapshot.paramMap.get('id'));

    this.gestionDatos.getSitioPorId(id).subscribe(
      (datos: any) => {

        if (datos['error']) {
          alert(datos['error']);
        } else {
          this.sitio = datos;

          // Convierte la fecha a Date
          this.sitio.fecha = new Date(this.sitio.fecha);

          // Carga el mapa cuando termina de cargar el DOM
          setTimeout(() => this.inicializarMapa(), 0);
          this.cargarComentarios();

          // Cambia el título de la página
          this.titleService.setTitle(this.sitio.nombre);
        }
      }
    );
  }

  // Carga el mapa
  inicializarMapa(): void {
    let lat = parseFloat(this.sitio.coordX);
    let lng = parseFloat(this.sitio.coordY);

    this.mapaDetalles = L.map('mapaDetalles').setView([lat, lng], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.mapaDetalles);

    this.marcadorUbicacion = L.marker([lat, lng]).addTo(this.mapaDetalles);
  }

  // Carga los comentarios del sitio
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

  // Devuelve a la página anterior
  volverPaginaAnterior(): void {
    this.location.back();
  }
}