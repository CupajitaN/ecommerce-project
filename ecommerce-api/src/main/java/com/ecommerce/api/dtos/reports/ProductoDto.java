package com.ecommerce.api.dtos.reports;

import lombok.Data;

@Data
public class ProductoDto {
    private Long id;
    private String nombre;
    private Integer stock;
}