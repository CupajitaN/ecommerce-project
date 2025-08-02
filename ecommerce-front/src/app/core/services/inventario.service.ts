import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface InventarioDto {
  id: number;
  nombre: string;
  cantidadDisponible: number;
}

@Injectable({ providedIn: 'root' })
export class InventarioService {
  private apiUrl = `${environment.api}/inventario`;

  constructor(private http: HttpClient) {}

  obtenerInventario(): Observable<InventarioDto[]> {
    return this.http.get<InventarioDto[]>(this.apiUrl);
  }

  crearInventario(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}`, data);
  }

  actualizarInventario(id: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  obtenerPorId(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
}
