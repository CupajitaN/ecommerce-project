package com.ecommerce.api.controllers;

import com.ecommerce.api.dtos.usuarios.UsuarioCreateDto;
import com.ecommerce.api.dtos.usuarios.UsuarioResponseDto;
import com.ecommerce.api.entities.Rol;
import com.ecommerce.api.entities.Usuario;
import com.ecommerce.api.repositories.RolRepository;
import com.ecommerce.api.services.AuditoriaService;
import com.ecommerce.api.services.interfaces.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import jakarta.validation.Valid;
import java.util.Optional;
import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final AuditoriaService auditoriaService;

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private RolRepository rolRepository;

    UsuarioController(AuditoriaService auditoriaService) {
        this.auditoriaService = auditoriaService;
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/registrar")
    public ResponseEntity<UsuarioResponseDto> registrar(@Valid @RequestBody UsuarioCreateDto dto) {
        Optional<Rol> rol = rolRepository.findByNombre(dto.getRol());
        if (rol.isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        Usuario usuario = Usuario.builder()
                .nombre(dto.getNombre())
                .correo(dto.getCorreo())
                .contrasena(dto.getContrasena())
                .rol(rol.get())
                .build();

        Usuario creado = usuarioService.registrar(usuario);

        UsuarioResponseDto respuesta = new UsuarioResponseDto();
        respuesta.setId(creado.getId());
        respuesta.setNombre(creado.getNombre());
        respuesta.setCorreo(creado.getCorreo());
        respuesta.setRol(creado.getRol().getNombre());
        respuesta.setClienteFrecuente(creado.isClienteFrecuente());
        
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String correoAutenticado = authentication.getName();

        auditoriaService.registrar(correoAutenticado, "Usuario", "Creación de usuario");

        return ResponseEntity.ok(respuesta);
    }

    @GetMapping("/listar")
    public List<UsuarioResponseDto> listarUsuarios() {
        return usuarioService.listarTodos();
    }


    @GetMapping("/{id}")
    public ResponseEntity<UsuarioResponseDto> obtenerPorId(@PathVariable Long id) {
        Optional<Usuario> usuarioOpt = usuarioService.buscarPorId(id);
        if (usuarioOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Usuario usuario = usuarioOpt.get();
        UsuarioResponseDto dto = new UsuarioResponseDto();
        dto.setId(usuario.getId());
        dto.setNombre(usuario.getNombre());
        dto.setCorreo(usuario.getCorreo());
        dto.setRol(usuario.getRol().getNombre());
        dto.setClienteFrecuente(usuario.isClienteFrecuente());

        return ResponseEntity.ok(dto);
    }


    @PutMapping("/{id}")
    public ResponseEntity<UsuarioResponseDto> actualizar(
            @PathVariable Long id,
            @RequestBody UsuarioCreateDto dto
    ) {
        Optional<Usuario> existente = usuarioService.buscarPorId(id);
        Optional<Rol> rol = rolRepository.findByNombre(dto.getRol());

        if (existente.isEmpty() || rol.isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        Usuario usuario = existente.get();
        usuario.setNombre(dto.getNombre());
        usuario.setCorreo(dto.getCorreo());
        if (dto.getContrasena() != null && !dto.getContrasena().isEmpty()) {
            usuario.setContrasena(dto.getContrasena());
        }
        usuario.setRol(rol.get());

        Usuario actualizado = usuarioService.registrar(usuario);

        UsuarioResponseDto respuesta = new UsuarioResponseDto();
        respuesta.setId(actualizado.getId());
        respuesta.setNombre(actualizado.getNombre());
        respuesta.setCorreo(actualizado.getCorreo());
        respuesta.setRol(actualizado.getRol().getNombre());
        respuesta.setClienteFrecuente(actualizado.isClienteFrecuente());

        return ResponseEntity.ok(respuesta);
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> desactivarUsuario(@PathVariable Long id) {
        Optional<Usuario> usuarioOpt = usuarioService.buscarPorId(id);
        if (usuarioOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Usuario usuario = usuarioOpt.get();
        usuario.setActivo(false);
        usuarioService.registrar(usuario);

        auditoriaService.registrar(usuario.getCorreo(), "Usuario", "Desactivar Usuario");

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/clientes-frecuentes")
    public List<Usuario> obtenerClientesFrecuentes() {
        return usuarioService.obtenerClientesFrecuentesActivos();
    }
}
