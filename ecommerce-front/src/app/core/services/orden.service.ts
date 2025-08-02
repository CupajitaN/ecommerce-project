import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

interface OrdenDetalleDto {
  productoId: number;
  cantidad: number;
  precioUnitario: number;
}

interface OrdenCreateDto {
  usuarioId: number;
  detalles: OrdenDetalleDto[];
  pedidoAleatorio: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class OrdenesService {
  private apiUrl =  `${environment.api}/ordenes`;

  constructor(private http: HttpClient) {}

  crearOrden(orden: OrdenCreateDto): Observable<any> {
    return this.http.post<any>(this.apiUrl, orden);
  }

  getOrdenes(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
