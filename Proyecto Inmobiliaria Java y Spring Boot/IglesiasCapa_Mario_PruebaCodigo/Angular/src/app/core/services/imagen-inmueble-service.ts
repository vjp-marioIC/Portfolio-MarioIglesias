import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { URL_IMAGEN_INMUEBLE } from '../environments/globals';

@Injectable({
  providedIn: 'root',
})
export class ImagenInmuebleService {
  private _http: HttpClient = inject(HttpClient);

  // MÉTODOS STORAGE IMAGEN INMUEBLE
  uploadImagenInmueble(formData: FormData, idInmueble: number): Observable<any> {
    return this._http.post<any>(`${URL_IMAGEN_INMUEBLE}${idInmueble}`, formData);
  }

  // Este método va a borrar la imagen física y el apunte en la BBDD
  deleteImagenInmueble(idImagen:number): Observable<any> {
    return this._http.delete<any>(`${URL_IMAGEN_INMUEBLE}${idImagen}`);
  }
}
