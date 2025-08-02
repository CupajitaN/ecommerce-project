package com.ecommerce.api;

import com.ecommerce.api.entities.Usuario;
import com.ecommerce.api.repositories.UsuarioRepository;
import com.ecommerce.api.services.impl.UsuarioServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.*;

public class UsuarioServiceImplTest {

    @Mock
    private UsuarioRepository usuarioRepository;

    @InjectMocks
    private UsuarioServiceImpl usuarioService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testObtenerClientesFrecuentes() {
        Usuario usuario = new Usuario();
        usuario.setNombre("Cliente 1");
        usuario.setClienteFrecuente(true);
        usuario.setActivo(true);

        when(usuarioRepository.findByClienteFrecuenteTrueAndActivoTrue()).thenReturn(List.of(usuario));

        List<Usuario> clientes = usuarioService.obtenerClientesFrecuentesActivos();

        assertEquals(1, clientes.size());
        assertTrue(clientes.get(0).isClienteFrecuente());
        assertTrue(clientes.get(0).isActivo());
    }
}