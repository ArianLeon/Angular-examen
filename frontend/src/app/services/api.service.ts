import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Bloque } from '../models/bloque';
import { Departamento } from '../models/departamento';
import { Condomino } from '../models/condomino';
import { Pago } from '../models/pago';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
private baseUrl = 'http://localhost:8080/api';

constructor(private http: HttpClient) { }


getBloques(): Observable<Bloque[]> { return this.http.get<Bloque[]>(`${this.baseUrl}/bloques`); }
saveBloque(bloque: Bloque): Observable<Bloque> { return this.http.post<Bloque>(`${this.baseUrl}/bloques`, bloque); }


getDepartamentos(): Observable<Departamento[]> { return this.http.get<Departamento[]>(`${this.baseUrl}/departamentos`); }
saveDepartamento(depto: Departamento): Observable<Departamento> { return this.http.post<Departamento>(`${this.baseUrl}/departamentos`, depto); }


getCondominos(): Observable<Condomino[]> { return this.http.get<Condomino[]>(`${this.baseUrl}/condominos`); }
saveCondomino(condomino: Condomino): Observable<Condomino> { return this.http.post<Condomino>(`${this.baseUrl}/condominos`, condomino); }

getPagos(): Observable<Pago[]> { return this.http.get<Pago[]>(`${this.baseUrl}/pagos`); }
savePago(pago: Pago): Observable<Pago> { return this.http.post<Pago>(`${this.baseUrl}/pagos`, pago); }
}