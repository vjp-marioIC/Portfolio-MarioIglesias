import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { IUsuario } from '../interfaces/iusuario';
import { IConfiguracion } from '../interfaces/iconfiguracion';

@Injectable({
  providedIn: 'root'
})

export class GestionDatosService {
  private url: string;

  constructor(private http: HttpClient, private router: Router) {
    this.url = 'http://localhost/extplora/api/';
  }

  /* * * * * * * * * * * * * * * * * * * * * * *
  *
  *           SESIONES
  * 
  * * * * * * * * * * * * * * * * * * * * * * */

  // Inicia la sesión del usuario
  getSesion(email: string, passwd: string) {
    return this.http.get(this.url + 'sesiones/getSesion.php?email=' + email + '&passwd=' + passwd);
  }

  // Elimina la sesión del usuario
  deleteSesion() {
    return this.http.delete(this.url + 'sesiones/deleteSesion.php?claveSesion=' + sessionStorage.getItem('sesion'));
  }

  /* * * * * * * * * * * * * * * * * * * * * * *
  *
  *           USUARIOS
  * 
  * * * * * * * * * * * * * * * * * * * * * * */

  // Registra un usuario
  postUsuario(usuario: IUsuario) {
    return this.http.post(this.url + 'usuarios/postUsuario.php', usuario);
  }

  // Obtiene los datos de un usuario
  getUsuario(id: any) {
    return this.http.get(this.url + 'usuarios/getUsuario.php?id=' + id);
  }

  // Obtiene todos los usuarios
  getUsuarios() {
    return this.http.get(this.url + 'usuarios/getUsuarios.php');
  }

  // Obtiene todos de los usuarios la bandeja (aquellos con los que ha intercambiado mensajes)
  getUsuariosBandeja() {
    return this.http.get(this.url + 'usuarios/getUsuariosBandeja.php?claveSesion=' + sessionStorage.getItem('sesion'));
  }

  // Actualiza un usuario (solo nombre y/o foto)
  putUsuario(usuario: IUsuario, claveSesion: string) {
    const datos = {
      nombre: usuario.nombre,
      foto: usuario.foto,
      claveSesion
    };

    return this.http.put(this.url + 'usuarios/putUsuario.php', datos);
  }

  // Elimina la cuenta del usuario
  deleteUsuario(claveSesion: string) {
    return this.http.delete(this.url + 'usuarios/deleteUsuario.php?claveSesion=' + claveSesion);
  }

  /* * * * * * * * * * * * * * * * * * * * * * *
  *
  *           SITIOS
  * 
  * * * * * * * * * * * * * * * * * * * * * * */

  // Registra un sitio
  postSitio(sitio: any) {
    return this.http.post(this.url + 'sitios/postSitio.php', JSON.stringify(sitio));
  }

  // Obtener un sitio por su ID
  getSitioPorId(id: number) {
    return this.http.get(this.url + 'sitios/getSitio.php?id=' + id);
  }

  // Obtiene todos los sitios de la aplicación
  getSitios() {
    return this.http.get(this.url + 'sitios/getSitios.php');
  }

  // Obtiene todos los sitios en el buscador
  getSitiosBuscador(nombre: any, idZona: any) {
    return this.http.get(this.url + 'sitios/getSitiosBuscador.php?nombre=' + nombre + '&idZona=' + idZona);
  }

  // Obtiene todos los sitios publicados por un usuario
  getSitiosUsuario(id: any) {
    return this.http.get(this.url + 'sitios/getSitiosUsuario.php?id=' + id);
  }

  // Actualiza un sitio
  putSitio(sitio: any) {
    return this.http.put(this.url + 'sitios/putSitio.php', JSON.stringify(sitio));
  }

  // Elimina un sitio de la base de datos
  deleteSitio(id: number) {
    let claveSesion = sessionStorage.getItem('sesion');
    return this.http.get(this.url + 'sitios/deleteSitio.php?id=' + id + '&claveSesion=' + claveSesion);
  }

  // Añade un like a un sitio
  putSitioLike(idSitio: number) {
    return this.http.put(this.url + 'sitios/putSitioLike.php', JSON.stringify({ id: idSitio }));
  }

  /* * * * * * * * * * * * * * * * * * * * * * *
  *
  *           IMÁGENES
  * 
  * * * * * * * * * * * * * * * * * * * * * * */

  // Sube la imagen del sitio a la aplicación
  postImagenSitio(imagen: FormData) {
    return this.http.post(this.url + 'imagenes/postImagenSitio.php', imagen);
  }

  // Método para subir la imagen de foto de perfil del usuario al servidor 
  postImagenUsuario(imagen: FormData) {
    return this.http.post(this.url + 'imagenes/postImagenUsuario.php', imagen);
  }

  /* * * * * * * * * * * * * * * * * * * * * * *
  *
  *           ZONAS
  * 
  * * * * * * * * * * * * * * * * * * * * * * */

  // Método para obtener todas las zonas
  getZonas() {
    return this.http.get(this.url + 'zonas/getZonas.php');
  }

  /* * * * * * * * * * * * * * * * * * * * * * *
  *
  *           POSTS
  * 
  * * * * * * * * * * * * * * * * * * * * * * */

  // Obtiene todos los posts
  getPosts() {
    return this.http.get(this.url + 'posts/getPosts.php');
  }

  // Crea un nuevo post
  crearPost(datos: any) {
    return this.http.post(this.url + 'posts/postPost.php', datos);
  }

  /* * * * * * * * * * * * * * * * * * * * * * *
  *
  *           MENSAJES
  * 
  * * * * * * * * * * * * * * * * * * * * * * */

  // Método para crear (enviar) un nuevo mensaje
  postMensaje(datos: any) {
    return this.http.post(this.url + 'mensajes/postMensaje.php', datos);
  }

  // Método para obtener mensajes entre dos usuarios
  getMensajes(idReceptor: number) {
    let claveSesion = sessionStorage.getItem('sesion');

    return this.http.get(this.url + 'mensajes/getMensajes.php?idReceptor=' + idReceptor + '&claveSesion=' + claveSesion);
  }

  /* * * * * * * * * * * * * * * * * * * * * * *
  *
  *           COMENTARIOS
  * 
  * * * * * * * * * * * * * * * * * * * * * * */

  // Añade un comentario a un sitio
  postComentario(datos: any) {
    return this.http.post(this.url + 'comentarios/postComentario.php', datos);
  }

  // Método para obtener todos los comentarios de un sitio
  getComentarios(idSitio: number) {
    return this.http.get(this.url + 'comentarios/getComentarios.php?idSitio=' + idSitio);
  }

  /* * * * * * * * * * * * * * * * * * * * * * *
  *
  *           COMENTARIOS POST
  * 
  * * * * * * * * * * * * * * * * * * * * * * */

  // Método para crear un nuevo comentario en un post
  postComentarioPost(datos: any) {
    return this.http.post(this.url + 'comentariosPost/postComentarioPost.php', datos);
  }

  // Método para obtener todos los comentarios de un post
  getComentariosPost(idPost: any) {
    return this.http.get(this.url + 'comentariosPost/getComentariosPost.php?idPost=' + idPost);
  }

  /* * * * * * * * * * * * * * * * * * * * * * *
  *
  *           CONFIGURACIONES
  * 
  * * * * * * * * * * * * * * * * * * * * * * */

  // Actualiza el modo de visualización del usuario
  putModoOscuro(datos: any) {
    return this.http.put(this.url + 'configuraciones/putModoOscuro.php', datos);
  }

  // Actualiza el tamaño de letra del usuario
  putTamanoLetra(datos: any) {
    return this.http.put(this.url + 'configuraciones/putTamanoLetra.php', datos);
  }
}