import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { LoginDto, JwtResponseDto } from '../models/auth.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'token';
  private roleKey = 'role';
  private nameKey = 'nombre';

  constructor(private http: HttpClient) {}

  login(data: LoginDto): Observable<JwtResponseDto> {
    return this.http.post<JwtResponseDto>(
      `${environment.api}/auth/login`,
      data,
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    ).pipe(
      tap(res => {
        localStorage.setItem(this.tokenKey, res.token);
        localStorage.setItem(this.roleKey, res.rol);
        localStorage.setItem(this.nameKey, res.nombre);
        const usuario = {
          id: res.idUsuario,
          nombre: res.nombre,
          correo: res.correo
        };
        localStorage.setItem('usuario', JSON.stringify(usuario));
      })
    );
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getUserRole(): string | null {
    return localStorage.getItem(this.roleKey);
  }

  logout() {
    localStorage.clear();
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
