package com.ecommerce.api.dtos.inventario;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class InventarioDto {
    private Long id;

    @NotBlank
    private String nombre;

    @NotNull
    private Integer cantidadDisponible;
}
