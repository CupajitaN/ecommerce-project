package com.ecommerce.api.repositories;

import com.ecommerce.api.entities.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ProductoRepository extends JpaRepository<Producto, Long> {
    @Query("SELECT COALESCE(SUM(p.cantidad), 0) FROM Producto p WHERE p.inventario.id = :inventarioId AND p.activo = true")
    int obtenerCantidadTotalUsadaPorInventario(@Param("inventarioId") Long inventarioId);
    List<Producto> findByActivoTrue();
}
