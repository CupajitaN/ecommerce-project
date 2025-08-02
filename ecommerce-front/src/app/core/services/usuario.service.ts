import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';


interface UsuarioCreateDto {
  nombre: string;
  correo: string;
  contrasena: string;
  rol: string;
}

interface UsuarioResponseDto {
  id: number;
  nombre: string;
  correo: string;
  rol: string;
  clienteFrecuente: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
    private apiUrl = `${environment.api}/usuarios`;
    private rolesUrl = `${environment.api}/roles`;

    constructor(private http: HttpClient) {}

    obtenerUsuarios(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/listar`);
    }

    crearUsuario(usuario: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/registrar`, usuario);
    }

    obtenerRoles(): Observable<any[]> {
        return this.http.get<any[]>(this.rolesUrl);
    }

    obtenerUsuarioPorId(id: number) {
      return this.http.get<any>(`${this.apiUrl}/${id}`);
    }

    actualizarUsuario(id: number, usuario: any) {
      return this.http.put(`${this.apiUrl}/${id}`, usuario);
    }

    eliminarUsuario(id: number) {
      return this.http.delete(`${this.apiUrl}/${id}`);
    }

    getUsuarioActual() {
      const usuarioStr = localStorage.getItem('usuario');
      let usuario: any = {};

      if (usuarioStr) {
        try {
          usuario = JSON.parse(usuarioStr);
        } catch {
          usuario = {};
        }
      }

      return {
        id: usuario?.id ?? null,
        nombre: localStorage.getItem('nombre') || usuario?.nombre || 'Usuario',
        correo: this.obtenerCorreoDesdeToken() || usuario?.correo || ''
      };
    }

    private obtenerCorreoDesdeToken(): string | null {
        const token = localStorage.getItem('token');
        if (!token) return null;

        const payload = token.split('.')[1];
        try {
          const decoded = JSON.parse(atob(payload));
          return decoded?.sub || null;
        } catch {
          return null;
        }
    }
}
