package com.ecommerce.api.dtos.usuarios;

import lombok.Data;

@Data
public class UsuarioResponseDto {
    private Long id;
    private String nombre;
    private String correo;
    private String rol;
    private boolean clienteFrecuente;
}
