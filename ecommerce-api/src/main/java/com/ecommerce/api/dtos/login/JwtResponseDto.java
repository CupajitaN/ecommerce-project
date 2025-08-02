package com.ecommerce.api.dtos.login;

import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class JwtResponseDto {
    private String token;
    private String tipo = "Bearer";
    private Long idUsuario;
    private String nombre;
    private String correo;
    private String rol;
}
