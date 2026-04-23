import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { GestionDatosService } from '../../services/gestion-datos.service';
import { Router } from '@angular/router';
import { IUsuario } from '../../interfaces/iusuario';

@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.scss']
})

export class RegistroComponent implements OnInit {
  // Atributos
  registroForm!: FormGroup;
  submitted = false;

  // Inicializa los servicios
  constructor(private fb: FormBuilder, private titleService: Title, private gestionDatos: GestionDatosService, private router: Router) {}

  // Se ejecuta al inicio del componente
  ngOnInit(): void {

    // Inicializa el formulario
    this.registroForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmacionPassword: ['', Validators.required]
    }, { validator: this.confirmarPassword });

    // Cambia el título de la página
    this.titleService.setTitle('Registro');
  }

  // Validador para confirmar que las contraseñas coinciden
  confirmarPassword(group: FormGroup) {
    const password = group.get('password')?.value;
    const confirmacionPassword = group.get('confirmacionPassword')?.value;
    return password === confirmacionPassword ? null : { notMatching: true };
  }

  // Registra al usuario en la base de datos
  guardarDatos(): void {

    this.submitted = true;

    if (this.registroForm.valid) {
      console.log('Formulario válido:', this.registroForm.value);

      // Almacena el usuario
      let usuario: IUsuario = {
        nombre: this.registroForm.value.nombre,
        email: this.registroForm.value.email,
        passwd: this.registroForm.value.password
      };

      console.log('Datos enviados:', JSON.stringify(usuario));

      // Añade el usuario a la base de datos
      this.gestionDatos.postUsuario(usuario).subscribe(
        (datos: any) => {
          if (datos['error']) {
            alert(datos['error']);
          } else {
            console.log(datos['OK']);
            this.router.navigate(['/login']);
          }
        }
      );
    }
  }
}