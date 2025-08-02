package com.ecommerce.api.dtos.reports;

import lombok.Data;

@Data
public class TopProductoDto {
    private String nombreProducto;
    private Long cantidadVendida;
}
