package com.ecommerce.api.dtos.login;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class LoginRequestDto {
    @Email
    @NotBlank
    private String correo;

    @NotBlank
    private String contrasena;
}
