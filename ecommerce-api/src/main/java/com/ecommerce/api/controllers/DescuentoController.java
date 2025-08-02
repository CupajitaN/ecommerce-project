package com.ecommerce.api.controllers;

import com.ecommerce.api.dtos.descuento.DescuentoCreateDto;
import com.ecommerce.api.dtos.descuento.DescuentoResponseDto;
import com.ecommerce.api.entities.Descuento;
import com.ecommerce.api.entities.Producto;
import com.ecommerce.api.services.interfaces.DescuentoService;
import com.ecommerce.api.repositories.DescuentoRepository;
import com.ecommerce.api.repositories.ProductoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/descuentos")
public class DescuentoController {

    @Autowired
    private DescuentoService descuentoService;

    @Autowired
    private ProductoRepository productoRepository;

    @Autowired
    private DescuentoRepository descuentoRepository;

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public ResponseEntity<DescuentoResponseDto> crear(@RequestBody DescuentoCreateDto dto) {
        Producto producto = productoRepository.findById(dto.getProductoId())
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        Descuento descuento = new Descuento();
        descuento.setNombre(dto.getNombre());
        descuento.setTipo(dto.getTipo());
        descuento.setPorcentaje(dto.getPorcentaje());
        descuento.setFechaInicio(dto.getFechaInicio());
        descuento.setFechaFin(dto.getFechaFin());
        descuento.setCondicion(dto.getCondicion());

        Descuento creado = descuentoRepository.save(descuento);

        producto.setDescuento(creado);
        productoRepository.save(producto);

        DescuentoResponseDto response = new DescuentoResponseDto();
        response.setId(creado.getId());
        response.setNombre(creado.getNombre());
        response.setTipo(creado.getTipo());
        response.setPorcentaje(creado.getPorcentaje());
        response.setFechaInicio(creado.getFechaInicio());
        response.setFechaFin(creado.getFechaFin());
        response.setProductoId(producto.getId());

        return ResponseEntity.ok(response);
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'CLIENTE')")
    @GetMapping
    public ResponseEntity<List<DescuentoResponseDto>> listar() {
        List<DescuentoResponseDto> lista = descuentoService.obtenerActivosEnRango(null).stream()
                .map(d -> {
                    DescuentoResponseDto r = new DescuentoResponseDto();
                    r.setId(d.getId());
                    r.setNombre(d.getNombre());
                    r.setTipo(d.getTipo());
                    r.setPorcentaje(d.getPorcentaje());
                    r.setFechaInicio(d.getFechaInicio());
                    r.setFechaFin(d.getFechaFin());
                    return r;
                }).collect(Collectors.toList());

        return ResponseEntity.ok(lista);
    }
}
