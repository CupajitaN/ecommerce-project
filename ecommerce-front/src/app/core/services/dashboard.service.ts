import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private apiUrl = `${environment.api}`;

  constructor(private http: HttpClient) {}

  obtenerOrdenes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/ordenes`);
  }

  obtenerProductosActivos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/reportes/productos-activos`);
  }

  obtenerClientesFrecuentes(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.api}/usuarios/clientes-frecuentes`);
  }
}
