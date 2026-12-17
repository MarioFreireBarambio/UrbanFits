package com.urbanfit.urbanfit.rest.dtos;

import com.urbanfit.urbanfit.model.entities.ProductoImagen;

public class ProductoImagenConversor {

    private ProductoImagenConversor() {}

    public static ProductoImagenDto toProductoImagenDto(ProductoImagen productoImagen) {
        return new ProductoImagenDto(
            productoImagen.getId(),
            productoImagen.getProducto().getId(),
            productoImagen.getPath(),
            productoImagen.getType(),
            productoImagen.getImage()
        );
    }

}
