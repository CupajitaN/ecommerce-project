package com.ecommerce.api.dtos.producto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ProductoUpdateDto {
    private String nombre;
    private String descripcion;
    private Double precio;
    @NotNull
    private Long categoriaId;
    private Boolean activo;
}
