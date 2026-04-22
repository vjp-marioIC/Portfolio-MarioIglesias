import { Injectable, signal } from '@angular/core';
import { ErrorRespuesta } from '../models/dtos';

@Injectable({
  providedIn: 'root',
})
export class ErrorStoreService {


  //Creamos dos variables en el CONTEXT de Angular
  _errorStatus = signal<number>(404);
  _errorMessage = signal<string>("El contenido que estás buscando no existe");

  setErrorStatus(status:number):void{
    this._errorStatus.set(status); //setea la signal en el contexto de Angular
  }
  
  setErrorMessage(message:string):void{  
    this._errorMessage.set(message); // Setea la signal en el contexto de Angula
  }
}