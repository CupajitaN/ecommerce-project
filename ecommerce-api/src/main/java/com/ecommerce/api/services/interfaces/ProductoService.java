package com.ecommerce.api.services.interfaces;

import com.ecommerce.api.entities.Producto;

import java.util.List;
import java.util.Optional;

public interface ProductoService {
    Producto crearProducto(Producto producto);
    Producto actualizarProducto(Long id, Producto producto);
    void eliminarProducto(Long id);
    List<Producto> listarActivos();
    List<Producto> buscarPorNombre(String nombre);
    Optional<Producto> buscarPorId(Long id);
}
