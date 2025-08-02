package com.ecommerce.api.dtos.orden;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class OrdenCreateDto {

    @NotNull
    private Long usuarioId;

    @NotNull
    private List<OrdenDetalleDto> detalles;

    private boolean pedidoAleatorio;
}
