package com.ecommerce.api.services;

import com.ecommerce.api.entities.Auditoria;
import com.ecommerce.api.repositories.AuditoriaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AuditoriaService {

    @Autowired
    private AuditoriaRepository auditoriaRepository;

    public void registrar(String usuario, String entidad, String accion) {
        Auditoria auditoria = Auditoria.builder()
                .usuario(usuario)
                .entidad(entidad)
                .accion(accion)
                .fecha(LocalDateTime.now())
                .build();

        auditoriaRepository.save(auditoria);
    }
}