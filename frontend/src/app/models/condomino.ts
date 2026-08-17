import { Bloque } from "./bloque";
import { Departamento } from "./departamento";

export interface Condomino {
  cedulaCondomino: string;
  nombreCondomino: string;
  apellidoCondomino: string;
  celularCondomino: string;
  telefonoCondomino: string;
  bloque: Bloque;
  departamento: Departamento;
}