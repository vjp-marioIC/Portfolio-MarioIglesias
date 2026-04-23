import { Component, OnInit } from '@angular/core';
import { ISitio } from '../../interfaces/isitio';
import { FormsModule } from '@angular/forms';
import { FiltroSitioPipe } from '../../pipes/filtro-sitio.pipe';
import { TarjetaSitioComponent } from '../tarjeta-sitio/tarjeta-sitio.component';
import { Title } from '@angular/platform-browser';
import { GestionDatosService } from '../../services/gestion-datos.service';

@Component({
  selector: 'app-pagina-principal',
  imports: [FormsModule, FiltroSitioPipe, TarjetaSitioComponent],
  templateUrl: './pagina-principal.component.html',
  styleUrls: ['./pagina-principal.component.scss']
})

export class PaginaPrincipalComponent implements OnInit {
  // Atributos
  filtroBusqueda: string = '';
  sitios: ISitio[] = [];

  // Inicializa los servicios
  constructor(private gestionDatos: GestionDatosService, private titleService: Title) { };

  // Se ejecuta al inicio del componente
  ngOnInit(): void {

    // Carga todos los sitios
    this.gestionDatos.getSitios().subscribe(
      (sitios: any) => {
        this.sitios = sitios;
      }
    );
    
    // Cambia el título de la página
    this.titleService.setTitle('Bienvenido');
  }
}