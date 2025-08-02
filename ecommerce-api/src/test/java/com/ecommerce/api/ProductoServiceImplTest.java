package com.ecommerce.api;

import com.ecommerce.api.entities.Producto;
import com.ecommerce.api.repositories.ProductoRepository;
import com.ecommerce.api.services.impl.ProductoServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.*;

public class ProductoServiceImplTest {

    @Mock
    private ProductoRepository productoRepository;

    @InjectMocks
    private ProductoServiceImpl productoService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testObtenerProductosActivos() {
        Producto producto = new Producto();
        producto.setNombre("Producto Test");
        producto.setActivo(true);

        when(productoRepository.findAll()).thenReturn(List.of(producto));

        List<Producto> activos = productoService.listarActivos();

        assertEquals(1, activos.size());
        assertTrue(activos.get(0).isActivo());
    }
}