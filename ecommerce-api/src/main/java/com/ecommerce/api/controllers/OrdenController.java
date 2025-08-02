package com.ecommerce.api.controllers;

import com.ecommerce.api.dtos.orden.OrdenCreateDto;
import com.ecommerce.api.dtos.orden.OrdenDetalleDto;
import com.ecommerce.api.dtos.orden.OrdenResponseDto;
import com.ecommerce.api.entities.*;
import com.ecommerce.api.repositories.ProductoRepository;
import com.ecommerce.api.services.AuditoriaService;
import com.ecommerce.api.services.interfaces.OrdenService;
import com.ecommerce.api.services.interfaces.UsuarioService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/ordenes")
public class OrdenController {

    private final AuditoriaService auditoriaService;

        @Autowired
        private OrdenService ordenService;

        @Autowired
        private UsuarioService usuarioService;

        @Autowired
        private ProductoRepository productoRepository;

    OrdenController(AuditoriaService auditoriaService) {
        this.auditoriaService = auditoriaService;
    }

        @PreAuthorize("hasAnyRole('ADMIN', 'CLIENTE')")
        @PostMapping
        public ResponseEntity<OrdenResponseDto> registrar(@Valid @RequestBody OrdenCreateDto dto) {
                Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
                String correo = authentication.getName(); // Este es el subject del JWT (correo)

                Usuario usuario = usuarioService.buscarPorCorreo(correo)
                        .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

                List<OrdenDetalle> detalles = dto.getDetalles().stream().map(d -> {
                Producto producto = productoRepository.findById(d.getProductoId())
                        .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

                return OrdenDetalle.builder()
                        .producto(producto)
                        .cantidad(d.getCantidad())
                        .precioUnitario(d.getPrecioUnitario())
                        .subtotal(d.getCantidad() * d.getPrecioUnitario())
                        .build();
                }).collect(Collectors.toList());

                Orden orden = Orden.builder()
                        .usuario(usuario)
                        .detalles(detalles)
                        .build();

                Orden guardada = ordenService.registrarOrden(orden, dto.isPedidoAleatorio());

                OrdenResponseDto respuesta = new OrdenResponseDto();
                respuesta.setId(guardada.getId());
                respuesta.setFecha(guardada.getFecha());
                respuesta.setTotal(guardada.getTotal());
                respuesta.setDescuentoAplicado(guardada.getDescuentoAplicado());
                respuesta.setTipoDescuentoAplicado(guardada.getTipoDescuentoAplicado());
                respuesta.setClienteFrecuente(guardada.isClienteFrecuente());

                List<OrdenDetalleDto> detallesDto = guardada.getDetalles().stream().map(d -> {
                OrdenDetalleDto det = new OrdenDetalleDto();
                det.setProductoId(d.getProducto().getId());
                det.setNombreProducto(d.getProducto().getNombre());
                det.setCantidad(d.getCantidad());
                det.setPrecioUnitario(d.getPrecioUnitario());
                return det;
                }).collect(Collectors.toList());

                respuesta.setDetalles(detallesDto);
                auditoriaService.registrar(usuario.getCorreo(), "Orden", "Creación de orden");
                
                return ResponseEntity.ok(respuesta);
        }

        @PreAuthorize("hasAnyRole('ADMIN', 'CLIENTE')")
        @GetMapping
        public ResponseEntity<List<OrdenResponseDto>> obtenerOrdenes() {
                Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
                String correo = authentication.getName();

                Usuario usuario = usuarioService.buscarPorCorreo(correo)
                        .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

                List<Orden> ordenes = usuario.getRol().getNombre().equalsIgnoreCase("ADMIN")
                        ? ordenService.obtenerTodas()
                        : ordenService.obtenerPorUsuario(usuario.getId());

                List<OrdenResponseDto> respuesta = ordenes.stream().map(o -> {
                        OrdenResponseDto dto = new OrdenResponseDto();
                        dto.setId(o.getId());
                        dto.setFecha(o.getFecha());
                        dto.setTotal(o.getTotal());
                        dto.setDescuentoAplicado(o.getDescuentoAplicado());
                        dto.setTipoDescuentoAplicado(o.getTipoDescuentoAplicado());
                        dto.setClienteFrecuente(o.isClienteFrecuente());
                        dto.setDetalles(o.getDetalles().stream().map(d -> {
                        OrdenDetalleDto det = new OrdenDetalleDto();
                        det.setProductoId(d.getProducto().getId());
                        det.setNombreProducto(d.getProducto().getNombre());
                        det.setCantidad(d.getCantidad());
                        det.setPrecioUnitario(d.getPrecioUnitario());
                        return det;
                        }).collect(Collectors.toList()));
                        dto.setCliente(o.getUsuario().getNombre());
                        return dto;
                }).collect(Collectors.toList());

                return ResponseEntity.ok(respuesta);
        }
}
