package com.ecommerce.api.controllers;

import com.ecommerce.api.dtos.descuento.DescuentoResponseDto;
import com.ecommerce.api.dtos.producto.ProductoResponseDto;
import com.ecommerce.api.entities.Categoria;
import com.ecommerce.api.entities.Inventario;
import com.ecommerce.api.entities.Producto;
import com.ecommerce.api.repositories.CategoriaRepository;
import com.ecommerce.api.repositories.InventarioRepository;
import com.ecommerce.api.repositories.ProductoRepository;
import com.ecommerce.api.services.interfaces.ProductoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.MediaType;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;
import java.io.File;
import java.io.IOException;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    @Autowired
    private ProductoService productoService;

    @Autowired
    private CategoriaRepository categoriaRepository;

    @Autowired
    private InventarioRepository inventarioRepository;

    @Autowired
    private ProductoRepository productoRepository;

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> crearProducto(
        @RequestParam("nombre") String nombre,
        @RequestParam("descripcion") String descripcion,
        @RequestParam("precio") Double precio,
        @RequestParam("categoriaId") Long categoriaId,
        @RequestParam("inventarioId") Long inventarioId,
        @RequestParam("cantidad") Integer cantidad,
        @RequestPart(value = "imagen", required = false) MultipartFile imagen
    ) {
        Categoria categoria = categoriaRepository.findById(categoriaId)
            .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));
        Inventario inventario = inventarioRepository.findById(inventarioId)
            .orElseThrow(() -> new RuntimeException("Inventario no encontrado"));

        String nombreArchivo = null;

        if (imagen != null && !imagen.isEmpty()) {
            try {
                String originalFilename = imagen.getOriginalFilename();
                nombreArchivo = System.currentTimeMillis() + "_" + originalFilename;
                String uploadDir = System.getProperty("user.dir") + File.separator + "uploads";

                File directorio = new File(uploadDir);
                if (!directorio.exists()) {
                    directorio.mkdirs();
                }

                File destino = new File(uploadDir + File.separator + nombreArchivo);
                imagen.transferTo(destino);
            } catch (IOException e) {
                e.printStackTrace();
                return ResponseEntity.status(500).body("Error al guardar la imagen");
            }
        }

        int cantidadUsada = productoRepository.obtenerCantidadTotalUsadaPorInventario(inventarioId);
        int stockDisponible = inventario.getCantidadDisponible();

        if (cantidad + cantidadUsada > stockDisponible) {
            return ResponseEntity.badRequest().body("La cantidad del producto no puede superar el stock total disponible en el inventario (" + stockDisponible + ")");
        }

        Producto producto = Producto.builder()
            .nombre(nombre)
            .descripcion(descripcion)
            .precio(precio)
            .categoria(categoria)
            .inventario(inventario)
            .imagen(nombreArchivo)
            .cantidad(cantidad)
            .activo(true)
            .build();

        Producto creado = productoService.crearProducto(producto);

        ProductoResponseDto respuesta = new ProductoResponseDto();
        respuesta.setId(creado.getId());
        respuesta.setNombre(creado.getNombre());
        respuesta.setDescripcion(creado.getDescripcion());
        respuesta.setPrecio(creado.getPrecio());
        respuesta.setCategoria(categoria.getNombre());
        respuesta.setStock(inventario.getCantidadDisponible());
        if (creado.getImagen() != null) {
            respuesta.setImagen("http://localhost:8080/uploads/" + creado.getImagen());
        }
        respuesta.setActivo(creado.isActivo());

        return ResponseEntity.ok(respuesta);
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'CLIENTE')")
    @GetMapping("/activos")
    public ResponseEntity<List<ProductoResponseDto>> listarActivos() {
        List<ProductoResponseDto> lista = productoService.listarActivos().stream().map(p -> {
            ProductoResponseDto dto = new ProductoResponseDto();
            dto.setId(p.getId());
            dto.setNombre(p.getNombre());
            dto.setDescripcion(p.getDescripcion());
            dto.setPrecio(p.getPrecio());
            dto.setCantidad(p.getCantidad());
            dto.setCategoria(p.getCategoria().getNombre());
            dto.setCategoriaId(p.getCategoria().getId());
            dto.setInventarioId(p.getInventario().getId());
            dto.setStock(p.getCantidad());
            dto.setActivo(p.isActivo());
            dto.setImagen(p.getImagen() != null ? "http://localhost:8080/uploads/" + p.getImagen() : null);
            if (p.getDescuento() != null) {
                DescuentoResponseDto dtoDesc = new DescuentoResponseDto();
                dtoDesc.setId(p.getDescuento().getId());
                dtoDesc.setNombre(p.getDescuento().getNombre());
                dtoDesc.setPorcentaje(p.getDescuento().getPorcentaje());
                dto.setDescuento(dtoDesc);
            }
            return dto;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(lista);
    }


    @PreAuthorize("hasAnyRole('ADMIN', 'CLIENTE')")
    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerPorId(@PathVariable Long id) {
        Producto producto = productoService.buscarPorId(id)
            .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        ProductoResponseDto dto = new ProductoResponseDto();
        dto.setId(producto.getId());
        dto.setNombre(producto.getNombre());
        dto.setDescripcion(producto.getDescripcion());
        dto.setPrecio(producto.getPrecio());
        dto.setCantidad(producto.getCantidad());
        dto.setCategoriaId(producto.getCategoria().getId());
        dto.setInventarioId(producto.getInventario().getId());
        dto.setCategoria(producto.getCategoria().getNombre());
        dto.setStock(producto.getInventario().getCantidadDisponible());
        dto.setActivo(producto.isActivo());
        if (producto.getImagen() != null) {
            dto.setImagen("http://localhost:8080/uploads/" + producto.getImagen());
        }

        if (producto.getDescuento() != null) {
            DescuentoResponseDto dtoDesc = new DescuentoResponseDto();
            dtoDesc.setId(producto.getDescuento().getId());
            dtoDesc.setNombre(producto.getDescuento().getNombre());
            dtoDesc.setPorcentaje(producto.getDescuento().getPorcentaje());
            dto.setDescuento(dtoDesc);
        }

        return ResponseEntity.ok(dto);
    }


    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> actualizarProducto(
            @PathVariable Long id,
            @RequestParam("nombre") String nombre,
            @RequestParam("descripcion") String descripcion,
            @RequestParam("precio") Double precio,
            @RequestParam("categoriaId") Long categoriaId,
            @RequestParam("inventarioId") Long inventarioId,
            @RequestParam(value = "cantidad", required = false) Integer cantidad,
            @RequestPart(value = "imagen", required = false) MultipartFile imagen
    ) {
        Categoria categoria = categoriaRepository.findById(categoriaId)
            .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));
        Inventario inventario = inventarioRepository.findById(inventarioId)
            .orElseThrow(() -> new RuntimeException("Inventario no encontrado"));

        Producto existente = productoService.buscarPorId(id)
            .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        existente.setNombre(nombre);
        existente.setDescripcion(descripcion);
        existente.setPrecio(precio);
        existente.setCategoria(categoria);
        existente.setInventario(inventario);
        if (cantidad != null) {
            existente.setCantidad(cantidad);
        }

        if (imagen != null && !imagen.isEmpty()) {
            try {
                String originalFilename = imagen.getOriginalFilename();
                String nombreArchivo = System.currentTimeMillis() + "_" + originalFilename;

                String uploadDir = System.getProperty("user.dir") + File.separator + "uploads";
                File directorio = new File(uploadDir);
                if (!directorio.exists()) directorio.mkdirs();
                File destino = new File(uploadDir + File.separator + nombreArchivo);
                imagen.transferTo(destino);

                existente.setImagen(nombreArchivo);
            } catch (IOException e) {
                return ResponseEntity.status(500).body("Error al subir imagen");
            }
        }

        Producto actualizado = productoService.actualizarProducto(id, existente);

        ProductoResponseDto dto = new ProductoResponseDto();
        dto.setId(actualizado.getId());
        dto.setNombre(actualizado.getNombre());
        dto.setDescripcion(actualizado.getDescripcion());
        dto.setPrecio(actualizado.getPrecio());
        dto.setCategoria(actualizado.getCategoria().getNombre());
        dto.setStock(actualizado.getInventario().getCantidadDisponible());
        dto.setActivo(actualizado.isActivo());
        dto.setImagen(actualizado.getImagen() != null
                ? "http://localhost:8080/uploads/" + actualizado.getImagen()
                : null);

        return ResponseEntity.ok(dto);
    }



    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> desactivarProducto(@PathVariable Long id) {
        Producto producto = productoService.buscarPorId(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        producto.setActivo(false);
        productoService.actualizarProducto(id, producto);

        return ResponseEntity.ok("Producto desactivado correctamente");
    }
}
