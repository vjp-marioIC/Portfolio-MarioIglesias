import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { FavoritoDTO, InmuebleDTO } from '../models/dtos';
import { Observable } from 'rxjs';
import { URL_API } from '../environments/globals';
import { Inmueble } from '../models/entities';

@Injectable({
  providedIn: 'root',
})
export class FavoritosService {

  private _http:HttpClient = inject(HttpClient);

  //Este método devuelve los id de los inmuebles favoritos de un usuario
  getFavoritosId(idUsuario:number):Observable<Array<InmuebleDTO>>{
    return this._http.get<Array<InmuebleDTO>>(`${URL_API}usuario-inmueble/${idUsuario}`);
  }

  //Este método devuelve todos los datos de todos los inmuebles favoritos de un usuario
  getFavoritosCompleto(idUsuario:number):Observable<Array<Inmueble>>{
    return this._http.get<Array<Inmueble>>(`${URL_API}usuario-inmueble-completo/${idUsuario}`);
  }


  addFavorito(idUsuario:number, idInmueble:number):Observable<FavoritoDTO>{
    const params = new HttpParams()
                        .set("usuid",idUsuario)
                        .set("inmid",idInmueble);

    return this._http.post<FavoritoDTO>(`${URL_API}usuario-inmueble`,null,{params});
  }

  deleteFavorito(idUsuario:number, idInmueble:number):Observable<any>{
     return this._http.delete<any>(`${URL_API}usuario-inmueble/${idUsuario}/${idInmueble}`);
  }
}