import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-mapa',
  imports: [],
  templateUrl: './mapa.component.html',
  styleUrls: ['./mapa.component.scss']
})

export class MapaComponent {
  @Output() enviarIdZona = new EventEmitter<number>();
  seleccionFinal: string = 'Ninguna';
  seleccionando: string = 'Ninguna';

  // Se ejecuta cuando el puntero está encima de la zona
  sobreZona(event: Event) {
    const target = event.target as HTMLElement;
    this.seleccionando = target.id;
  }

  // Se ejecuta cuando el puntero sale de la zona
  salirZona(event: Event) {
    const target = event.target as HTMLElement;
    this.seleccionando = this.seleccionFinal;
  }

  // Selecciona la zona y la resalta
  seleccionarZona(event: Event) {
    const seleccionada = document.querySelector('.seleccionada');
    const target = event.target as HTMLElement;

    seleccionada?.classList.remove('seleccionada');
    target.classList.add('seleccionada');

    this.seleccionFinal = target.id;
    this.enviar();
  }

  /* Transforma el nombre de la zona en su id correspondiente
  y lo envía al formulario */
  enviar() {
    let idZona;

    switch (this.seleccionFinal) {
      case 'Sierra de Gata':
        idZona = 1;
        break;
      case 'Las Hurdes':
        idZona = 2;
        break;
      case 'Valle del Ambroz':
        idZona = 3;
        break;
      case 'Valle del Jerte':
        idZona = 4;
        break;
      case 'La Vera':
        idZona = 5;
        break;
      case 'Valle del Alagón':
        idZona = 6;
        break;
      case 'Plasencia - Monfragüe':
        idZona = 7;
        break;
      case 'Campo Arañuelo':
        idZona = 8;
        break;
      case 'Alcántara - Sierra de San Pedro':
        idZona = 9;
        break;
      case 'Llanos de Cáceres':
        idZona = 10;
        break;
      case 'Trujillo - Miajadas':
        idZona = 11;
        break;
      case 'Villuercas - Ibores - Jara':
        idZona = 12;
        break;
      case 'Badajoz - Lácara - Baldíos':
        idZona = 13;
        break;
      case 'Tierras de Mérida':
        idZona = 14;
        break;
      case 'Vegas Altas del Guadiana':
        idZona = 15;
        break;
      case 'La Serena':
        idZona = 16;
        break;
      case 'La Siberia':
        idZona = 17;
        break;
      case 'Tierra de Barros':
        idZona = 18;
        break;
      case 'Olivenza':
        idZona = 19;
        break;
      case 'Sierra Suroeste':
        idZona = 20;
        break;
      case 'Zafra - Río Bodión':
        idZona = 21;
        break;
      case 'Campiña Sur':
        idZona = 22;
        break;
      case 'Tentudía':
        idZona = 23;
        break;
    }

    this.enviarIdZona.emit(idZona);
  }
}
