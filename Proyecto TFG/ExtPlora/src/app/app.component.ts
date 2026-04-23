import { Component, OnInit, Renderer2 } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { IUsuario } from './interfaces/iusuario';
import { TemaService } from './services/tema.service';
import { GestionDatosService } from './services/gestion-datos.service';

@Component({
  selector: 'app-root',
  imports: [RouterModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})

export class AppComponent implements OnInit {
  // Atributos
  yearActual: number = new Date().getFullYear();
  usuario: IUsuario | null = null;
  idUsuario = parseInt('' + sessionStorage.getItem('idUsuario'));

  // Inicializa los servicios
  constructor(private router: Router, private gestionDatos: GestionDatosService, private temaService: TemaService, private renderer: Renderer2) {}

  // Se ejecuta al iniciar el componente
  ngOnInit(): void {
    this.inicializarDatos();

    // Carga el modo de visualización correspondiente
    this.temaService.modoOscuro.subscribe(modoOscuro => {
      if (modoOscuro) {
        this.renderer.addClass(document.body, 'modo-oscuro');
        this.renderer.removeClass(document.body, 'modo-claro');
      } else {
        this.renderer.addClass(document.body, 'modo-claro');
        this.renderer.removeClass(document.body, 'modo-oscuro');
      }
    });

    // Carga el tamaño de la letra correspondiente
    let tamanoLetra = sessionStorage.getItem('tamanoLetra');
    let clase = '';

    switch(tamanoLetra) {
      case '14':
        clase = 'letra-pequena';
        break;
      case '16':
        clase = 'letra-mediana';
        break;
      case '18':
        clase = 'letra-grande';
        break;
      default:
        clase = 'letra-mediana';
        break;
    }

    // Aplica el tamaño de la letra
    this.renderer.addClass(document.body, clase);
  }

  // Carga los datos del usuario
  inicializarDatos() {
    const sesion = sessionStorage.getItem('sesion');
    const modoOscuro = sessionStorage.getItem('modoOscuro');
    const tamanoLetra = sessionStorage.getItem('tamanoLetra');

    // Si la sesión existe carga los datos
    if (sesion) {
      this.gestionDatos.getUsuario(sessionStorage.getItem('idUsuario')).subscribe(
        (datos: any) => {

          // Comprueba si existe un error
          if (datos['error']) {

            // Muestra el error
            alert(datos['error']);
          } else {

            // Carga los datos del usuario
            this.usuario = {
              nombre: datos['nombre'],
              email: datos['email'],
              foto: datos['foto']
            };
          }
        }
      );
    }

    // Carga el modo oscuro
    if (modoOscuro) {
      if (modoOscuro === '1') {
        this.temaService.establecerModoOscuro(true);
      }
    }

    // Carga el tamaño de la letra
    if (tamanoLetra) {
      let clase = '';

      switch(tamanoLetra) {
        case '14':
          clase = 'letra-pequena';
          break;
        case '16':
          clase = 'letra-mediana';
          break;
        case '18':
          clase = 'letra-grande';
          break;
        default:
          clase = 'letra-mediana';
          break;
      }

      // Aplica el tamaño de la letra en el body
      document.body.classList.add(clase);
    }
  }

  // Cierra la sesión del usuario, eliminando sus datos
  cerrarSesion() {

    // Elimina la sesión de la base de datos
    this.gestionDatos.deleteSesion().subscribe(
      (datos: any) => {
        if (datos['error']) {
          alert(datos['error']);
        } else {
          console.log(datos['OK']);
        }
      }
    );

    // Reinicia el sessionStorage
    sessionStorage.clear();

    // Establece el modo claro por defecto
    this.temaService.establecerModoOscuro(false);

    // Establece el tamaño de letra por defecto
    document.body.classList.remove('letra-pequena', 'letra-grande');
    document.body.classList.add('letra-mediana');

    this.usuario = null;
    window.location.reload();

    // Redirecciona a la página principal
    this.router.navigate(['/paginaPrincipal']);
  }

  /* Recarga la página para evitar bugs al acceder al perfil del usuario
  si ya estabas previamente en el de otro */
  recargar() {
    setTimeout(
      () => {
        window.location.reload();
      }, 1
    );
  }
}