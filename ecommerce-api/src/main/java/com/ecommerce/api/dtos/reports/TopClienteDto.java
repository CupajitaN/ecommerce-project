package com.ecommerce.api.dtos.reports;

import lombok.Data;

@Data
public class TopClienteDto {
    private String nombreCliente;
    private String correo;
    private Long ordenesRealizadas;
}
