import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface DescuentoCreateDto {
  nombre: string;
  tipo: string;
  porcentaje: number;
  fechaInicio: string;
  fechaFin: string;
  condicion: string;
  productoId: number | null;
}

export interface DescuentoResponseDto {
  id: number;
  nombre: string;
  tipo: string;
  porcentaje: number;
  fechaInicio: string;
  fechaFin: string;
}

@Injectable({ providedIn: 'root' })
export class DescuentosService {
    private apiUrl = `${environment.api}/descuentos`;

    constructor(private http: HttpClient) {}

    listar(): Observable<any[]> {
      return this.http.get<any[]>(this.apiUrl);
    }

    crear(descuento: any): Observable<any> {
      return this.http.post(this.apiUrl, descuento);
    }

    obtenerDescuentosActivos() {
      return this.http.get<any[]>(`${this.apiUrl}`);
    }
}