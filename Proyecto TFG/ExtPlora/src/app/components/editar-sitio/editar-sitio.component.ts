import { Component, OnInit } from '@angular/core';
import { MapaComponent } from '../mapa/mapa.component';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ISitio } from '../../interfaces/isitio';
import { GestionDatosService } from '../../services/gestion-datos.service';
import { Title } from '@angular/platform-browser';
import * as L from 'leaflet';

@Component({
  selector: 'app-editar-sitio',
  imports: [MapaComponent, ReactiveFormsModule],
  templateUrl: './editar-sitio.component.html',
  styleUrls: ['./editar-sitio.component.scss']
})

export class EditarSitioComponent implements OnInit {
  // Atributos
  sitioForm!: FormGroup;
  sitio!: ISitio;

  mapaEditar: any;
  marcadorUbicacion: any;
  archivoSeleccionado: File | null = null;

  // Inicializa los servicios
  constructor(private fb: FormBuilder, private router: Router, private route: ActivatedRoute, private gestionDatos: GestionDatosService, private titleService: Title) { }

  // Se ejecuta al inicio del componente
  ngOnInit(): void {
    // Obtener id de ruta
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.gestionDatos.getSitioPorId(id).subscribe(
      (datos: any) => {

        if (datos['error']) {
          alert(datos['error']);
        } else {
          this.sitio = datos;   
          this.inicializarFormulario(this.sitio);
          this.inicializarMapa();
        }
      }
    );

    // Cambia el título de la página
    this.titleService.setTitle('Editar Sitio');
  }

  // Inicializa el formulario
  inicializarFormulario(sitio: any): void {
    this.sitioForm = this.fb.group({
      id: [sitio.id],
      nombre: [sitio.nombre, Validators.required],
      coordX: [sitio.coordX, Validators.required],
      coordY: [sitio.coordY, Validators.required],
      imagen: [sitio.imagen, Validators.required],
      idZona: [sitio.idZona, Validators.required],
      claveSesion: [sessionStorage.getItem('sesion'), Validators.required]
    });
  }

  // Inicializa el mapa
  inicializarMapa(): void {
    let lat = parseFloat(this.sitio.coordX);
    let lng = parseFloat(this.sitio.coordY);

    this.mapaEditar = L.map('mapaEditar').setView([lat, lng], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.mapaEditar);

    this.marcadorUbicacion = L.marker([lat, lng]).addTo(this.mapaEditar);

    this.mapaEditar.on('click', (e: any) => {
      const newLat = e.latlng.lat;
      const newLng = e.latlng.lng;

      this.marcadorUbicacion.setLatLng([newLat, newLng]);

      this.sitioForm.patchValue({
        coordX: newLat,
        coordY: newLng
      });
    });
  }

  // Sube la imagen a la aplicación
  subirImagen(): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!this.archivoSeleccionado) {
        return resolve(this.sitio.imagen + '');
      }

      // Prepara la imagen para mandarla a la API
      let formData = new FormData();
      formData.append('imagen', this.archivoSeleccionado, this.archivoSeleccionado.name);

      // Envía la imagen
      this.gestionDatos.postImagenSitio(formData).subscribe(
        (respuesta: any) => {

          // Si hay un error, lo muestra por pantalla
          if (respuesta['error']) {
            reject(respuesta['error']);
          } else {
            console.log(respuesta['OK']);
            resolve(respuesta['nombre']);
          }
        }
      );
    });
  }

  // Selecciona una imagen
  seleccionarImg(event: Event): void {
    let input = event.target as HTMLInputElement;

    // Comprueba que exista un fichero en el input
    if (input.files) {
      if (input.files.length !== 0) {
        this.archivoSeleccionado = input.files[0];
        this.sitioForm.get('imagen')?.setValue('temp');
      }
    }
  }

  // Selecciona el id de la zona
  actualizarIdZona(idZona: number): void {
    this.sitioForm.patchValue({
      idZona: idZona
    });
  }

  // Actualiza el sitio
  guardarDatos(): void {

    // Si el formulario es incorrecto, escapa de la función
    if (this.sitioForm.invalid) return;

    // Primero subir imagen si es nueva
    this.subirImagen().then(
      (imagenNombre) => {

        // Asignamos la imagen al formulario
        this.sitioForm.patchValue({
          imagen: imagenNombre
        });

        const sitioData = this.sitioForm.value;

        this.gestionDatos.putSitio(sitioData).subscribe(
          (datos: any) => {
            if (datos['error']) {
              alert(datos['error']);
            } else {
              console.log(datos['OK']);
              this.router.navigate(['/perfilUsuario']);
            }
          }
        );
      }
    );
  }
}