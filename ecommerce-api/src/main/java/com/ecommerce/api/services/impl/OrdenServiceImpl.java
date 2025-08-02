package com.ecommerce.api.services.impl;

import com.ecommerce.api.entities.*;
import com.ecommerce.api.repositories.OrdenRepository;
import com.ecommerce.api.services.interfaces.DescuentoService;
import com.ecommerce.api.services.interfaces.OrdenService;
import com.ecommerce.api.services.interfaces.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrdenServiceImpl implements OrdenService {

    @Autowired
    private OrdenRepository ordenRepository;

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private DescuentoService descuentoService;

   @Override
    public Orden registrarOrden(Orden orden, boolean pedidoAleatorio) {
        LocalDateTime ahora = LocalDateTime.now();

        double total = orden.getDetalles().stream()
                .mapToDouble(d -> d.getCantidad() * d.getPrecioUnitario())
                .sum();

        double porcentajeDescuento = 0.0;
        String tipoDescuento = "";

        // Descuento por horario
        List<Descuento> descuentosActivos = descuentoService.obtenerActivosEnRango(ahora);
        boolean estaEnRangoHorario = descuentosActivos.stream()
                .anyMatch(d -> "HORARIO".equalsIgnoreCase(d.getTipo()));

        if (estaEnRangoHorario) {
            porcentajeDescuento += 10.0;
            tipoDescuento += "Horario";
        }

        // Descuento aleatorio (independiente del horario)
        if (pedidoAleatorio) {
            boolean aplicarDescuento = Math.random() < 0.5;
            if (aplicarDescuento) {
                porcentajeDescuento += 50.0;
                tipoDescuento += (tipoDescuento.isEmpty() ? "" : " + ") + "Pedido aleatorio";
            }
        }

        // Descuento por cliente frecuente
        Usuario usuario = usuarioService.actualizarCompras(orden.getUsuario().getId());
        if (usuario.isClienteFrecuente()) {
            porcentajeDescuento += 5.0;
            tipoDescuento += (tipoDescuento.isEmpty() ? "" : " + ") + "Cliente frecuente";
            orden.setClienteFrecuente(true);
        } else {
            orden.setClienteFrecuente(false);
        }

        double montoDescuento = total * (porcentajeDescuento / 100.0);
        double totalConDescuento = total - montoDescuento;

        orden.setTotal(totalConDescuento);
        orden.setDescuentoAplicado(montoDescuento);
        orden.setTipoDescuentoAplicado(tipoDescuento);
        orden.setFecha(ahora);

        orden.getDetalles().forEach(d -> d.setOrden(orden));

        return ordenRepository.save(orden);
    }


    @Override
    public List<Orden> obtenerTodas() {
        return ordenRepository.findAll();
    }

    @Override
    public List<Orden> obtenerPorUsuario(Long usuarioId) {
        return ordenRepository.findByUsuarioId(usuarioId);
    }
}
