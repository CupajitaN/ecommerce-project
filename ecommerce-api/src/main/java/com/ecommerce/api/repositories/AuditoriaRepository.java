package com.ecommerce.api.repositories;

import com.ecommerce.api.entities.Auditoria;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuditoriaRepository extends JpaRepository<Auditoria, Long> {
}