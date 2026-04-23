import { Component, OnInit } from '@angular/core';
import { MapaComponent } from '../mapa/mapa.component';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { GestionDatosService } from '../../services/gestion-datos.service';
import * as L from 'leaflet';

@Component({
  selector: 'app-crear-sitio',
  imports: [MapaComponent, ReactiveFormsModule],
  templateUrl: './crear-sitio.component.html',
  styleUrls: ['./crear-sitio.component.scss']
})

export class CrearSitioComponent implements OnInit {
  // Atributos
  sitioForm!: FormGroup;
  mapa: any;
  marcadorUbicacion: any;
  archivoSeleccionado: File | null = null;
  isZonaSeleccionada: boolean = false;

  // Inicializa los servicios
  constructor(private fb: FormBuilder, private router: Router, private gestionDatos: GestionDatosService, private titleService: Title) { }

  // Se ejecuta al inicio del componente
  ngOnInit(): void {
    this.inicializarFormulario();
    this.inicializarMapa();

    // Cambia el título de la página
    this.titleService.setTitle('Crear Nuevo Sitio');
  }

  // Inicializa el formulario del sitio
  inicializarFormulario(): void {
    this.sitioForm = this.fb.group({
      nombre: ['', [Validators.required]],
      coordX: [null, [Validators.required]],
      coordY: [null, [Validators.required]],
      imagen: [null, [Validators.required]],
      idZona: [null, [Validators.required]]
    });
  }

  // Inicializa el mapa para sacar las coordenadas
  inicializarMapa(): void {
    this.mapa = L.map('mapa').setView([40.031, -6.08], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.mapa);

    this.mapa.on('click', (e: any) => {
      let lat = e.latlng.lat;
      let lng = e.latlng.lng;

      // SI NO HAY UN MARCADOR, LO MUEVO
      if (this.marcadorUbicacion) {
        this.marcadorUbicacion.setLatLng([lat, lng]);
      } else {
        this.marcadorUbicacion = L.marker([lat, lng]).addTo(this.mapa);
      }

      // ACTUALIZO EL FORMULARIO CON LOS NUEVOS DATOS
      this.sitioForm.patchValue({
        coordX: lat,
        coordY: lng
      });
    });
  }

  // Selecciona el id de la zona
  actualizarIdZona(idZona: number): void {
    this.sitioForm.patchValue({
      idZona: idZona
    });
  }

  // Crea un nuevo sitio en la aplicación
  crearSitio(): void {

    // Si el formulario no es válido, interrumpe la función
    if (this.sitioForm.invalid) {
      console.log('Formulario inválido');
      return;
    }

    // Sube la imagen al servidor y luego trabaja con ella
    this.subirImagen().then(
      (imagenNombre) => {

        // Asignamos la imagen al formulario
        this.sitioForm.patchValue({
          imagen: imagenNombre
        });

        // Carga los datos del sitio
        let sitioData = this.sitioForm.value;
        sitioData.claveSesion = sessionStorage.getItem('sesion');

        // Sube el sitio al servidor
        this.gestionDatos.postSitio(sitioData).subscribe(
          (respuesta: any) => {

            if (respuesta['error']) {
              alert(respuesta['error']);
            } else {
              console.log(respuesta['OK']);
              this.router.navigate(['/perfilUsuario']);
            }        
          }
        );
      }).catch(
        (error) => {
          alert(error);
        }
      );
  }

  // Sube la imagen a la aplicación
  subirImagen(): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!this.archivoSeleccionado) {
        return reject('Error: No se seleccionó ninguna imagen');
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
}