package com.ecommerce.api.services.interfaces;

import com.ecommerce.api.entities.Descuento;

import java.time.LocalDateTime;
import java.util.List;

public interface DescuentoService {
    Descuento crear(Descuento descuento);
    List<Descuento> obtenerActivosEnRango(LocalDateTime fecha);
    Descuento buscarPorTipo(String tipo);
}
