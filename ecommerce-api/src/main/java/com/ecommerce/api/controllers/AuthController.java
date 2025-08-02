package com.ecommerce.api.controllers;

import com.ecommerce.api.dtos.login.JwtResponseDto;
import com.ecommerce.api.dtos.login.LoginRequestDto;
import com.ecommerce.api.entities.Usuario;
import com.ecommerce.api.repositories.UsuarioRepository;
import com.ecommerce.api.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authManager;

    @Autowired
    private JwtTokenProvider jwtProvider;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequestDto dto) {
        try {
            authManager.authenticate(
                new UsernamePasswordAuthenticationToken(dto.getCorreo(), dto.getContrasena())
            );

            Usuario usuario = usuarioRepository.findByCorreo(dto.getCorreo()).orElseThrow();
            String token = jwtProvider.generarToken(usuario);

            return ResponseEntity.ok(new JwtResponseDto(
                token,
                "Bearer",
                usuario.getId(),
                usuario.getNombre(),
                usuario.getCorreo(),
                usuario.getRol().getNombre()
            ));
        } catch (Exception e) {
            e.printStackTrace(); // Verás el error real en consola
            return ResponseEntity.status(403).body("Credenciales inválidas: " + e.getMessage());
        }
    }
}
