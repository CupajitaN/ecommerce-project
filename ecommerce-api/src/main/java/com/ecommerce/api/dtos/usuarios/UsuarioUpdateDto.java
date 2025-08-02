package com.ecommerce.api.dtos.usuarios;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class UsuarioUpdateDto {
    @NotBlank
    private String nombre;

    private String contrasena;

    private String rol;
}
