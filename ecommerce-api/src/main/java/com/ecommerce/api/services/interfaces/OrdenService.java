package com.ecommerce.api.services.interfaces;

import com.ecommerce.api.entities.Orden;
import java.util.List;


public interface OrdenService {
    Orden registrarOrden(Orden orden, boolean pedidoAleatorio);
    List<Orden> obtenerTodas();
    List<Orden> obtenerPorUsuario(Long usuarioId);
}
