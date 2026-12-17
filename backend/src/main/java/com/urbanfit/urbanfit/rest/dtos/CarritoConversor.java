package com.urbanfit.urbanfit.rest.dtos;

import java.util.List;

import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.entities.Carrito;
import com.urbanfit.urbanfit.model.entities.LineaCarrito;
import com.urbanfit.urbanfit.model.entities.ProductoImagen;
import com.urbanfit.urbanfit.model.services.ProductoService;

public class CarritoConversor {

    private CarritoConversor() {}

    public static CarritoDto toDto(Carrito carrito, ProductoService productoService) {

        if (carrito == null) {
            return null;
        }

        CarritoDto carritoDto = new CarritoDto();
        carritoDto.setId(carrito.getId());
        carritoDto.setUsuarioId(carrito.getUsuario() != null ? carrito.getUsuario().getId() : null);

        if (carrito.getLineasCarrito() != null) {
            List<LineaCarritoAndImagenDto> lineas = carrito.getLineasCarrito().stream()
                    .map(linea -> LineaCarritoConversor.toLineaCarritoAndImagenDto(linea,
                            findPrimeraImagen(linea, productoService)))
                    .toList();
            carritoDto.setLineasCarrito(lineas);
        }

        return carritoDto;

    }

    private static ProductoImagen findPrimeraImagen(LineaCarrito linea, ProductoService productoService) {
        try {
            return productoService.getFirstProductoImagen(linea.getProductoTalla().getProducto().getId());
        } catch (InstanceNotFoundException e) {
            return null;
        }
    }

}
