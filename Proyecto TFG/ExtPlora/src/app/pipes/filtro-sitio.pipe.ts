import { Pipe, PipeTransform } from '@angular/core';
import { ISitio } from '../interfaces/isitio';

@Pipe({
  name: 'filtroSitio'
})

export class FiltroSitioPipe implements PipeTransform {

  // Filtro los sitios por nombre y los comparo con la cadena introducida, sin case sensitive
  transform(arraySitios: ISitio[], filtro: string): ISitio[] {
    return arraySitios.filter(
      (sitio) => {
        return sitio.nombre.toLowerCase().includes(filtro.toLowerCase());
      }
    );
  }
}