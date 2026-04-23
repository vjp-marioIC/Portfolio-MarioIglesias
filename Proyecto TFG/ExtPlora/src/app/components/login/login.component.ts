import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { GestionDatosService } from '../../services/gestion-datos.service';

@Component({
  selector: 'app-login',
  imports: [RouterModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})

export class LoginComponent implements OnInit {

  // Atributos
  loginForm!: FormGroup;
  submitted = false;

  // Inicializa los servicios
  constructor(private fb: FormBuilder, private router: Router, private titleService: Title, private gestionDatos: GestionDatosService) {}

  // Se ejecuta al inicio del componente
  ngOnInit(): void {

    // Inicializa el formulario
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    // Si el usuario está loggeado, redirecciona a la página principal
    if (sessionStorage.getItem('sesion')) {
      this.router.navigate(['/paginaPrincipal']);
    }

    // Cambia el título de la página
    this.titleService.setTitle('Login');
  }

   // Inicia la sesión del usuario
   iniciarSesion(): void {
    this.submitted = true;
    
    if (this.loginForm.valid) {
      let { email, password } = this.loginForm.value;

      this.gestionDatos.getSesion(email, password).subscribe(
        (datos: any) => {
          if (datos['error']) {
            alert(datos['error']);
          } else {
            console.log(datos['OK']);

            // Añade la sesión, el id del usuario y las configuraciones al sessionStorage
            sessionStorage.setItem('sesion', datos['sesion']);
            sessionStorage.setItem('idUsuario', datos['idUsuario']);
            sessionStorage.setItem('tamanoLetra', datos['tamanoLetra']);
            sessionStorage.setItem('modoOscuro', datos['modoOscuro']);

            // Recarga la página y redirecciona a la página principal
            window.location.reload();
            this.router.navigate(['/paginaPrincipal']);
          }
        }
      );  
    }
  }
}