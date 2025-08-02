package com.ecommerce.api.dtos.orden;

import lombok.Data;

@Data
public class OrdenDetalleDto {
    private Long productoId;
    private String nombreProducto;
    private int cantidad;
    private double precioUnitario;
}