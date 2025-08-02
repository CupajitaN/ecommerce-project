package com.ecommerce.api.controllers;

import com.ecommerce.api.dtos.reports.ProductoDto;
import com.ecommerce.api.dtos.reports.TopClienteDto;
import com.ecommerce.api.dtos.reports.TopProductoDto;
import com.ecommerce.api.entities.Producto;
import com.ecommerce.api.entities.Usuario;
import com.ecommerce.api.repositories.OrdenRepository;
import com.ecommerce.api.repositories.ProductoRepository;
import com.ecommerce.api.repositories.UsuarioRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/reportes")
public class ReportesController {

    @Autowired
    private OrdenRepository ordenRepository;

    @Autowired
    private ProductoRepository productoRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @GetMapping("/top5-productos")
    public ResponseEntity<List<TopProductoDto>> top5Productos() {
        Map<String, Long> contador = new HashMap<>();

        ordenRepository.findAll().forEach(o -> o.getDetalles().forEach(d -> {
            String nombre = d.getProducto().getNombre();
            contador.put(nombre, contador.getOrDefault(nombre, 0L) + d.getCantidad());
        }));

        List<TopProductoDto> top = contador.entrySet().stream()
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
                .limit(5)
                .map(e -> {
                    TopProductoDto dto = new TopProductoDto();
                    dto.setNombreProducto(e.getKey());
                    dto.setCantidadVendida(e.getValue());
                    return dto;
                }).collect(Collectors.toList());

        return ResponseEntity.ok(top);
    }

    @GetMapping("/top5-clientes")
    public ResponseEntity<List<TopClienteDto>> top5Clientes() {
        Map<String, Long> contador = new HashMap<>();

        ordenRepository.findAll().forEach(o -> {
            String correo = o.getUsuario().getCorreo();
            contador.put(correo, contador.getOrDefault(correo, 0L) + 1);
        });

        List<TopClienteDto> top = contador.entrySet().stream()
                .map(e -> {
                    String correo = e.getKey();
                    Usuario usuario = usuarioRepository.findByCorreo(correo).orElse(null);

                    // Aplicar filtro por cliente frecuente y activo
                    if (usuario != null && usuario.isClienteFrecuente() && usuario.isActivo()) {
                        TopClienteDto dto = new TopClienteDto();
                        dto.setCorreo(correo);
                        dto.setNombreCliente(usuario.getNombre());
                        dto.setOrdenesRealizadas(e.getValue());
                        return dto;
                    }

                    return null; // usuario no válido
                })
                .filter(Objects::nonNull)
                .sorted(Comparator.comparing(TopClienteDto::getOrdenesRealizadas).reversed())
                .limit(5)
                .collect(Collectors.toList());

        return ResponseEntity.ok(top);
    }


    @GetMapping("/productos-activos")
    public ResponseEntity<List<ProductoDto>> productosActivos() {
        List<Producto> activos = productoRepository.findByActivoTrue();
        List<ProductoDto> result = activos.stream().map(p -> {
            ProductoDto dto = new ProductoDto();
            dto.setId(p.getId());
            dto.setNombre(p.getNombre());
            dto.setStock(p.getInventario().getCantidadDisponible());
            return dto;
        }).toList();
        return ResponseEntity.ok(result);
    }
}
