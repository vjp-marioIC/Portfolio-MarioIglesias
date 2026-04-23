import { IConfiguracion } from "./iconfiguracion";

export interface IUsuario {
    id?: number;
    nombre?: string;
    email?: string;
    passwd?: string;
    foto?: string;
    fecha?: string;
}