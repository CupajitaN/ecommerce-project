package com.ecommerce.api;

import com.ecommerce.api.entities.Descuento;
import com.ecommerce.api.repositories.DescuentoRepository;
import com.ecommerce.api.services.impl.DescuentoServiceImpl;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class DescuentoServiceTest {

    @Mock
    private DescuentoRepository descuentoRepository;

    @InjectMocks
    private DescuentoServiceImpl descuentoService;

    public DescuentoServiceTest() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testCrearDescuento() {
        Descuento descuento = new Descuento();
        descuento.setNombre("Descuento test");
        descuento.setPorcentaje(10);
        descuento.setFechaInicio(LocalDateTime.now());
        descuento.setFechaFin(LocalDateTime.now().plusDays(1));

        when(descuentoRepository.save(any(Descuento.class))).thenReturn(descuento);

        Descuento result = descuentoService.crear(descuento);
        assertEquals("Descuento test", result.getNombre());
        verify(descuentoRepository, times(1)).save(descuento);
    }
}
