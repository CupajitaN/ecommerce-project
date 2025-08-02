package com.ecommerce.api.services.interfaces;

import com.ecommerce.api.dtos.usuarios.UsuarioResponseDto;
import com.ecommerce.api.entities.Usuario;

import java.util.Optional;

import java.util.List;

public interface UsuarioService {
    Usuario registrar(Usuario usuario);
    Optional<Usuario> buscarPorCorreo(String correo);
    Usuario actualizarCompras(Long usuarioId);
    List<UsuarioResponseDto> listarTodos();
    Optional<Usuario> buscarPorId(Long id);
    List<Usuario> obtenerClientesFrecuentesActivos();
}
