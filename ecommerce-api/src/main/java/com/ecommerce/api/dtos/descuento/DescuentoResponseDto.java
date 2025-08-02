package com.ecommerce.api.dtos.descuento;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class DescuentoResponseDto {
    private Long id;
    private String nombre;
    private String tipo;
    private Double porcentaje;
    private LocalDateTime fechaInicio;
    private LocalDateTime fechaFin;
    private Long productoId;
}
