package com.urbanfit.urbanfit.model.services;

import java.util.Date;

import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.entities.Carrito;

public interface CarritoService {

    Carrito addProductoCarrito(Long usuarioId, Long productoTallaId, int cantidad) throws InstanceNotFoundException;

    Carrito verCarrito(Long usuarioId) throws InstanceNotFoundException;

    void eliminarLinea(Long usuarioId, Long lineaCarritoId) throws InstanceNotFoundException;

    Carrito actualizarCantidad(Long usuarioId, Long lineaCarritoId, int nuevaCantidad) throws InstanceNotFoundException;

    /**
     * Elimina las líneas de carrito cuya reserva caducó antes de {@code fecha} y devuelve su stock.
     *
     * @return número de líneas eliminadas
     */
    int eliminarLineasCaducadas(Date fecha);

}
