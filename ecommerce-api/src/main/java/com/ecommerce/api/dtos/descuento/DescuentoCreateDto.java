package com.ecommerce.api.dtos.descuento;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class DescuentoCreateDto {
    private String nombre;
    private String tipo;
    private double porcentaje;
    private LocalDateTime fechaInicio;
    private LocalDateTime fechaFin;
    private String condicion;
    private Long productoId;
}
