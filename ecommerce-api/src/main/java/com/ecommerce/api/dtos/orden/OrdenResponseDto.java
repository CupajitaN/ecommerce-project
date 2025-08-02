package com.ecommerce.api.dtos.orden;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class OrdenResponseDto {
    private Long id;
    private LocalDateTime fecha;
    private Double total;
    private Double descuentoAplicado;
    private String tipoDescuentoAplicado;
    private boolean clienteFrecuente;
    private List<OrdenDetalleDto> detalles;
    private String cliente;
}
