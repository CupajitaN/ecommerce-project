package com.ecommerce.api.services.impl;

import com.ecommerce.api.entities.Descuento;
import com.ecommerce.api.repositories.DescuentoRepository;
import com.ecommerce.api.services.interfaces.DescuentoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class DescuentoServiceImpl implements DescuentoService {

    @Autowired
    private DescuentoRepository descuentoRepository;

    @Override
    public Descuento crear(Descuento descuento) {
        return descuentoRepository.save(descuento);
    }

    @Override
    public List<Descuento> obtenerActivosEnRango(LocalDateTime fecha) {
        LocalDateTime fechaFiltro = (fecha != null) ? fecha : LocalDateTime.now();
        return descuentoRepository.findAll().stream()
                .filter(d -> d.getFechaInicio() != null && d.getFechaFin() != null)
                .filter(d -> !fechaFiltro.isBefore(d.getFechaInicio()) && !fechaFiltro.isAfter(d.getFechaFin()))
                .toList();
    }

    @Override
    public Descuento buscarPorTipo(String tipo) {
        return descuentoRepository.findAll().stream()
                .filter(d -> d.getTipo().equalsIgnoreCase(tipo))
                .findFirst()
                .orElse(null);
    }
}
