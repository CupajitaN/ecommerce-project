package com.ecommerce.api.services.impl;

import com.ecommerce.api.dtos.usuarios.UsuarioResponseDto;
import com.ecommerce.api.entities.Usuario;
import com.ecommerce.api.repositories.UsuarioRepository;
import com.ecommerce.api.services.interfaces.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.List;

@Service
public class UsuarioServiceImpl implements UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public Usuario registrar(Usuario usuario) {
        if (usuario.getContrasena() != null && !usuario.getContrasena().startsWith("$2a$")) {
            usuario.setContrasena(passwordEncoder.encode(usuario.getContrasena()));
        }
        return usuarioRepository.save(usuario);
    }

    @Override
    public Optional<Usuario> buscarPorCorreo(String correo) {
        return usuarioRepository.findByCorreo(correo);
    }

    @Override
    public Usuario actualizarCompras(Long usuarioId) {
        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        usuario.setTotalCompras(usuario.getTotalCompras() + 1);

        // Si pasa de 5 compras, es cliente frecuente
        if (usuario.getTotalCompras() >= 3) {
            usuario.setClienteFrecuente(true);
        }

        return usuarioRepository.save(usuario);
    }

    @Override
    public List<UsuarioResponseDto> listarTodos() {
        return usuarioRepository.findAll().stream().map(usuario -> {
            UsuarioResponseDto dto = new UsuarioResponseDto();
            dto.setId(usuario.getId());
            dto.setNombre(usuario.getNombre());
            dto.setCorreo(usuario.getCorreo());
            dto.setRol(usuario.getRol().getNombre());
            dto.setClienteFrecuente(usuario.isClienteFrecuente());
            return dto;
        }).toList();
    }

    @Override
    public Optional<Usuario> buscarPorId(Long id) {
        return usuarioRepository.findById(id);
    }


    @Override
    public List<Usuario> obtenerClientesFrecuentesActivos() {
        return usuarioRepository.findByClienteFrecuenteTrueAndActivoTrue();
    }
}
