import { Bloque } from "./bloque";
import { Condomino } from "./condomino";
import { Departamento } from "./departamento";

export interface Pago {
  id?: number;
  fechaPago: string;
  anioMesPago: string;
  valorPagoAlicuota: number;
  valorPagoConsumoServicios: number;
  condomino: Condomino;
  bloque: Bloque;
  departamento: Departamento;
}