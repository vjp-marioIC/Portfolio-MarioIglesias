import { Component, OnInit } from '@angular/core';
import { ISitio } from '../../interfaces/isitio';
import { TarjetaSitioComponent } from '../tarjeta-sitio/tarjeta-sitio.component';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MapaComponent } from '../mapa/mapa.component';
import { GestionDatosService } from '../../services/gestion-datos.service';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-buscador',
  imports: [TarjetaSitioComponent, MapaComponent, ReactiveFormsModule],
  templateUrl: './buscador.component.html',
  styleUrls: ['./buscador.component.scss']
})
export class BuscadorComponent implements OnInit {
  sitios: ISitio[] = [];
  isZonaSeleccionada: boolean = false;
  buscarSitioForm!: FormGroup;

  // Inicializa los servicios
  constructor(private fb: FormBuilder, private gestionDatos: GestionDatosService, private titleService: Title) { };

  // Inicializa el formulario del sitio
  inicializarFormulario(): void {
    this.buscarSitioForm = this.fb.group({
      nombre: ['', [Validators.required]],
      idZona: [null, [Validators.required]]
    });
  }

  // Selecciona el id de la zona
  actualizarIdZona(idZona: number): void {
    this.buscarSitioForm.patchValue({
      idZona: idZona
    });
  }

  // Método para buscar sittios
  bucarSitios(): void {
    let nombre = this.buscarSitioForm.value.nombre;
    let idZona = this.buscarSitioForm.value.idZona;

    this.gestionDatos.getSitiosBuscador(nombre, idZona).subscribe(
      (datos: any) => {
        this.sitios = datos;
      }
    );
  }

  // Se ejecuta al inicio del componente
  ngOnInit(): void {
    this.inicializarFormulario();

    // Carga todos los sitios
    this.gestionDatos.getSitios().subscribe(
      (sitios: any) => {
        this.sitios = sitios;
      }
    );
    
    // Cambia el título de la página
    this.titleService.setTitle('Buscador');
  }
}