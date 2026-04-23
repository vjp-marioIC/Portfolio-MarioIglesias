import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TemaService {
  private modoOscuroSubject = new BehaviorSubject<boolean>(false);
  modoOscuro = this.modoOscuroSubject.asObservable();

  constructor() {}

  cambiarModoOscuro(): void {
    let nuevoModo = !this.modoOscuroSubject.value;
    this.modoOscuroSubject.next(nuevoModo);
  }

  establecerModoOscuro(modo: boolean): void {
    this.modoOscuroSubject.next(modo);
  }
}