package com.ecommerce.api.dtos.producto;

import com.ecommerce.api.dtos.descuento.DescuentoResponseDto;

import lombok.Data;

@Data
public class ProductoResponseDto {
    private Long id;
    private String nombre;
    private String descripcion;
    private Double precio;
    private String categoria;
    private Integer stock;
    private boolean activo;
    private String imagen;
    private Long categoriaId;
    private Long inventarioId;
    private Integer cantidad;
    private DescuentoResponseDto descuento;
}