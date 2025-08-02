export interface LoginDto {
  correo: string;
  contrasena: string;
}

export interface JwtResponseDto {
  token: string;
  tipo: string;
  idUsuario: number;
  nombre: string;
  correo: string;
  rol: string;
}
