package com.ecommerce.api.dtos.categoria;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CategoriaDto {
    private Long id;

    @NotBlank
    private String nombre;

    private String descripcion;
}
