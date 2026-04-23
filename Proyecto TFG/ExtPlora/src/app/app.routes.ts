import { Routes } from '@angular/router';
import { PaginaPrincipalComponent } from './components/pagina-principal/pagina-principal.component';
import { RegistroComponent } from './components/registro/registro.component';
import { LoginComponent } from './components/login/login.component';
import { DetallesSitioComponent } from './components/detalles-sitio/detalles-sitio.component';
import { PerfilUsuarioComponent } from './components/perfil-usuario/perfil-usuario.component';
import { EditarSitioComponent } from './components/editar-sitio/editar-sitio.component';
import { CrearSitioComponent } from './components/crear-sitio/crear-sitio.component';
import { ConfiguracionComponent } from './components/configuracion/configuracion.component';
import { AuthGuard } from './guards/auth.guard';
import { MensajesDirectosBandejaComponent } from './components/mensajes-directos-bandeja/mensajes-directos-bandeja.component';
import { MensajeDirectoChatComponent } from './components/mensaje-directo-chat/mensaje-directo-chat.component';
import { ForoComponent } from './components/foro/foro.component';
import { BuscadorComponent } from './components/buscador/buscador.component';

export const routes: Routes = [
    { path: 'paginaPrincipal', component: PaginaPrincipalComponent },
    { path: 'login', component: LoginComponent },
    { path: 'registro', component: RegistroComponent },
    { path: 'detallesSitio/:id', component: DetallesSitioComponent },
    { path: 'foro', component: ForoComponent },
    { path: 'buscador', component: BuscadorComponent },
    { path: 'editarSitio/:id', component: EditarSitioComponent, canActivate: [AuthGuard] },
    { path: 'perfilUsuario/:id', component: PerfilUsuarioComponent, canActivate: [AuthGuard] },
    { path: 'crearSitio', component: CrearSitioComponent, canActivate: [AuthGuard] },
    { path: 'configuracion', component: ConfiguracionComponent, canActivate: [AuthGuard] },
    { path: 'mensajesDirectosBandeja', component: MensajesDirectosBandejaComponent, canActivate: [AuthGuard] },
    { path: 'mensajeDirectoChat/:id', component: MensajeDirectoChatComponent, canActivate: [AuthGuard] },
    { path: '', redirectTo: '/paginaPrincipal', pathMatch: 'full' },
    { path: '**', redirectTo: '/paginaPrincipal' }
];