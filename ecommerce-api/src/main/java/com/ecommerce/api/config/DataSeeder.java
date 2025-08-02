package com.ecommerce.api.config;

import org.springframework.security.crypto.password.PasswordEncoder;
import com.ecommerce.api.entities.Usuario;  
import com.ecommerce.api.repositories.UsuarioRepository;
import com.ecommerce.api.repositories.RolRepository;
import com.ecommerce.api.entities.Rol;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private RolRepository rolRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostConstruct
    public void init() {
        if (rolRepository.count() == 0) {
            Rol adminRol = Rol.builder().nombre("admin").build();
            Rol clienteRol = Rol.builder().nombre("cliente").build();
            rolRepository.save(adminRol);
            rolRepository.save(clienteRol);
            System.out.println("✅ Roles admin y cliente creados.");
        }

        if (!usuarioRepository.findByCorreo("admin@ecommerce.com").isPresent()) {
            Rol rolAdmin = rolRepository.findByNombre("admin").orElseThrow();

            Usuario admin = new Usuario();
            admin.setCorreo("admin@ecommerce.com");
            admin.setContrasena(passwordEncoder.encode("admin123"));
            admin.setRol(rolAdmin);
            usuarioRepository.save(admin);

            System.out.println("✅ Usuario admin creado.");
        } else {
            System.out.println("ℹ️ El usuario admin ya existe.");
        }
    }
}
