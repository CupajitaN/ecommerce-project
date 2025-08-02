package com.ecommerce.api.controllers;

import com.ecommerce.api.entities.Rol;
import com.ecommerce.api.repositories.RolRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/roles")
public class RolController {

    @Autowired
    private RolRepository rolRepository;

    @GetMapping
    public List<Rol> obtenerRoles() {
        return rolRepository.findAll();
    }
}
