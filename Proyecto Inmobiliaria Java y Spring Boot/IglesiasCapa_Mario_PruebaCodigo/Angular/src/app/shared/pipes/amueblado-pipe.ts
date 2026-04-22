import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'amueblado'
})
export class AmuebladoPipe implements PipeTransform {

  transform(value: number): String {
    return (value === 0) ? "No amueblad" : "Amueblado";
  }
}