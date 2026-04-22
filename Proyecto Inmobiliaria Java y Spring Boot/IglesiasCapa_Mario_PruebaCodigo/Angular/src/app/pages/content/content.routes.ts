import { ConsultaHipotecas } from "./consulta-hipotecas/consulta-hipotecas";
import { Contactar } from "./contactar/contactar";
import { DetailFavoritos } from "./detail-favoritos/detail-favoritos";
import { DetailFinder } from "./detail-finder/detail-finder";
import { DetailInmobiliaria } from "./detail-inmobiliaria/detail-inmobiliaria";
import { DetailInmueble } from "./detail-inmueble/detail-inmueble";
import { ErrorGeneral } from "./error-general/error-general";
import { Home } from "./home/home";
import { MapaWeb } from "./mapa-web/mapa-web";
import { NuestrosServicios } from "./nuestros-servicios/nuestros-servicios";
import { PublicaTuAnuncio } from "./publica-tu-anuncio/publica-tu-anuncio";
import { RegistroUsuario } from "./registro-usuario/registro-usuario";
import { SobreElPisito } from "./sobre-el-pisito/sobre-el-pisito";

export const CONTENT_ROUTES = [

    {
        path:'',
        component: Home
    },
    {
        path:'home',
        component: Home
    },
    {
        path:'error',
        component: ErrorGeneral
    },
    {
        path:'publica-anuncio',
        component: PublicaTuAnuncio
    },
    {
        path:'consulta-hipoteca',
        component: ConsultaHipotecas
    },
    {
        path:'nuestros-servicios',
        component: NuestrosServicios
    },
    {
        path:'sobre-el-pisito',
        component:SobreElPisito
    },
    {
        path:'contactar',
        component:Contactar
    },
    {
        path:'mapa-web',
        component: MapaWeb
    },
    {
        path:'registro-usuario',
        component: RegistroUsuario
    },
    {
        path:'detail-finder/:idTipo/:idPoblacion/:idOperacion',
        component: DetailFinder
    },
    {
        path:'detail-inmueble/:id',
        component: DetailInmueble
    },
    {
        path:'detail-inmobiliaria/:id',
        component: DetailInmobiliaria
    },
    {
        path:'detail-favoritos',
        component: DetailFavoritos
    }
];