package com.ecommerce.api.controllers;

import com.ecommerce.api.dtos.inventario.InventarioDto;
import com.ecommerce.api.entities.Inventario;
import com.ecommerce.api.repositories.InventarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

import jakarta.validation.Valid;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/inventario")
public class InventarioController {

    @Autowired
    private InventarioRepository inventarioRepository;

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public ResponseEntity<InventarioDto> crearInventario(@Valid @RequestBody InventarioDto dto) {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
    System.out.println("Usuario autenticado: " + auth.getName());
    System.out.println("Roles asignados: " + auth.getAuthorities());
        Inventario inventario = Inventario.builder()
                .nombre(dto.getNombre())
                .cantidadDisponible(dto.getCantidadDisponible())
                .build();

        Inventario guardado = inventarioRepository.save(inventario);

        dto.setId(guardado.getId());
        return ResponseEntity.ok(dto);
    }

    @GetMapping
    public ResponseEntity<List<InventarioDto>> listarInventario() {
        List<InventarioDto> lista = inventarioRepository.findAll().stream().map(i -> {
            InventarioDto dto = new InventarioDto();
            dto.setId(i.getId());
            dto.setNombre(i.getNombre());
            dto.setCantidadDisponible(i.getCantidadDisponible());
            return dto;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(lista);
    }

    @GetMapping("/{id}")
    public ResponseEntity<InventarioDto> obtenerPorId(@PathVariable Long id) {
        return inventarioRepository.findById(id)
                .map(i -> {
                    InventarioDto dto = new InventarioDto();
                    dto.setId(i.getId());
                    dto.setNombre(i.getNombre());
                    dto.setCantidadDisponible(i.getCantidadDisponible());
                    return ResponseEntity.ok(dto);
                })
                .orElse(ResponseEntity.notFound().build());
    }


    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<InventarioDto> actualizarInventario(@PathVariable Long id, @Valid @RequestBody InventarioDto dto) {
        return inventarioRepository.findById(id)
                .map(inventario -> {
                    inventario.setNombre(dto.getNombre());
                    inventario.setCantidadDisponible(dto.getCantidadDisponible());
                    inventarioRepository.save(inventario);
                    dto.setId(inventario.getId());
                    return ResponseEntity.ok(dto);
                })
                .orElse(ResponseEntity.notFound().build());
    }


    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarInventario(@PathVariable Long id) {
        return inventarioRepository.findById(id)
                .map((Inventario inventario) -> {
                    inventarioRepository.delete(inventario);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
