import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ReportesService {
    private apiUrl = `${environment.api}/reportes`;

    constructor(private http: HttpClient) {}

    obtenerTopProductos(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/top5-productos`);
    }

    obtenerTopClientes(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/top5-clientes`);
    }

    obtenerProductosActivos(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/productos-activos`);
    }
}
