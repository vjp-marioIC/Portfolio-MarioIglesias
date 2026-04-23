import { Component } from '@angular/core';
import { IUsuario } from '../../interfaces/iusuario';
import { IConfiguracion } from '../../interfaces/iconfiguracion';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { GestionDatosService } from '../../services/gestion-datos.service';
import { TemaService } from '../../services/tema.service';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-configuracion',
  imports: [ReactiveFormsModule],
  templateUrl: './configuracion.component.html',
  styleUrls: ['./configuracion.component.scss']
})
export class ConfiguracionComponent {
  // VARIABLES
  usuarioForm!: FormGroup;
  modoOscuro: boolean = false;
  archivoSeleccionado: File | null = null;

  // Inicializa los servicios
  constructor(private fb: FormBuilder, private router: Router, private titleService: Title, private temaService: TemaService, private gestionDatos: GestionDatosService) { }

  // Se ejecuta al inicio del componente
  ngOnInit(): void {
    this.usuarioForm = this.fb.group({
      nombre: [''],
      foto: ['']
    });

    this.titleService.setTitle('Configuración');
  }

  // Actualiza la foto de perfil y el nombre
  guardarCambios() {

    // Si el formulario no es válido, interrumpe la función
    if (this.usuarioForm.invalid) {
      console.log('Formulario inválido');
      return;
    }

    // Sube la imagen al servidor y luego trabaja con ella
    this.subirImagen().then(
      (imagenNombre) => {

        // Asignamos la imagen al formulario
        this.usuarioForm.patchValue({
          foto: imagenNombre
        });

        // Carga los datos del usuario
        let userData = this.usuarioForm.value;

        // Actualiza el usuario en la base de datos
        this.gestionDatos.putUsuario(userData, '' + sessionStorage.getItem('sesion')).subscribe(
          (respuesta: any) => {

            if (respuesta['error']) {
              alert(respuesta['error']);
            } else {
              console.log(respuesta['OK']);

              // Recarga la página para aplicar los cambios visualmente
              window.location.reload();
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
      this.gestionDatos.postImagenUsuario(formData).subscribe(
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
        this.usuarioForm.get('foto')?.setValue('temp');
      }
    }
  }

  // Actualiza el modo de visualización
  cambiarTema(): void {
    this.temaService.cambiarModoOscuro();

    let nuevoModo = this.temaService['modoOscuroSubject'].value;
    let numModo;

    // Si activas el modo oscuro, numModo vale 1
    if (nuevoModo) {
      numModo = 1;
    } else {
      numModo = 0;
    }

    // Actualiza sessionStorage con la nueva configuración
    sessionStorage.setItem('modoOscuro', numModo + '');

    // Crea un objeto con la nueva configuración
    const configuracion = {
      id: sessionStorage.getItem('idUsuario'),
      modoOscuro: numModo,
      claveSesion: sessionStorage.getItem('sesion')
    };

    // Guarda en la base de datos la configuración
    this.gestionDatos.putModoOscuro(configuracion).subscribe(
      (datos: any) => {

        // Si hay un error, lo muestra por pantalla
        if (datos['error']) {
          alert(datos['error']);
        } else {
          console.log(datos['OK']);
        }
      }
    );
  }

  // Actualiza el tamaño de la letra
  cambiarTamanoLetra(event: Event): void {
    let selectElement = event.target as HTMLSelectElement;
    let valor = selectElement.value;

    // Aplica la clase CSS al body
    document.body.classList.remove('letra-pequena', 'letra-mediana', 'letra-grande');
    document.body.classList.add("letra-" + valor);

    // Almacena el tamaño de la letra
    let numTamano;

    switch (valor) {
      case 'pequena':
        numTamano = 14;
        break;
      case 'mediana':
        numTamano = 16;
        break;
      case 'grande':
        numTamano = 18;
        break;
    }

    // Actualiza sessionStorage con la nueva configuración
    sessionStorage.setItem('tamanoLetra', numTamano + '');

    // Crea un objeto con la nueva configuración
    const configuracion = {
      id: sessionStorage.getItem('idUsuario'),
      tamanoLetra: numTamano,
      claveSesion: sessionStorage.getItem('sesion')
    };

    // Guarda en la base de datos la configuración
    this.gestionDatos.putTamanoLetra(configuracion).subscribe(
      (datos: any) => {

        // Si hay un error, lo muestra por pantalla
        if (datos['error']) {
          alert(datos['error']);
        } else {
          console.log(datos['OK']);
        }
      }
    );
  }

  // Elimina la cuenta del usuario
  eliminarCuenta() {
    if (confirm('¿Estás seguro de que quieres eliminar tu cuenta? Esta acción no se puede deshacer.')) {

      this.gestionDatos.deleteUsuario(sessionStorage.getItem('sesion') + '').subscribe(
        (respuesta: any) => {

          // Limpia la sesión y redirige a la página principal
          sessionStorage.clear();
          this.router.navigate(['/paginaPincipal']);
          window.location.reload();
          alert('Cuenta eliminada con éxito.');
        }
      );
    }
  }
}