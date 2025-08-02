package com.ecommerce.api.dtos.producto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ProductoCreateDto {

    @NotBlank
    private String nombre;

    private String descripcion;

    @NotNull
    private Double precio;

    @NotNull
    private Long categoriaId;

    @NotNull
    private Long inventarioId;
}
