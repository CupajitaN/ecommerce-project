package com.ecommerce.api.dtos.login;

import lombok.Data;

@Data
public class RegisterResponseDto {
    private Long id;
    private String nombre;
    private String correo;
    private String rol;
    private boolean clienteFrecuente;
}
