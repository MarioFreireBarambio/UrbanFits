package com.urbanfit.urbanfit.rest.dtos;

import com.urbanfit.urbanfit.model.entities.LineaCarrito;
import com.urbanfit.urbanfit.model.entities.ProductoImagen;

public class LineaCarritoConversor {

    private LineaCarritoConversor() {}

    public static LineaCarritoAndImagenDto toLineaCarritoAndImagenDto(LineaCarrito linea, ProductoImagen productoImagen) {

        if (linea == null) {
            return null;
        }

        ProductoImagenDto productoImagenDto = productoImagen != null
            ? new ProductoImagenDto(
                productoImagen.getId(),
                productoImagen.getPath(),
                productoImagen.getType(),
                productoImagen.getImage())
            : null;

        return new LineaCarritoAndImagenDto(
            linea.getId(),
            linea.getProductoTalla().getId(),
            linea.getQuantity(),
            linea.getPrice(),
            linea.getFechaExpiracion(),
            linea.getProductoTalla().getProducto().getNombre(),
            linea.getProductoTalla().getProducto().getMarca().getNombre(),
            productoImagenDto
        );

    }

}
