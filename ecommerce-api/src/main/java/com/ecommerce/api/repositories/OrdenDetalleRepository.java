package com.ecommerce.api.repositories;

import com.ecommerce.api.entities.OrdenDetalle;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrdenDetalleRepository extends JpaRepository<OrdenDetalle, Long> {
}
