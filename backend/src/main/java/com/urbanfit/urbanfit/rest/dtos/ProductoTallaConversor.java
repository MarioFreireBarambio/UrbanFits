package com.urbanfit.urbanfit.rest.dtos;

import java.util.List;
import java.util.stream.Collectors;

import com.urbanfit.urbanfit.model.entities.Producto;
import com.urbanfit.urbanfit.model.entities.ProductoTalla;

public class ProductoTallaConversor {
    
    public static ProductoTallaDto toProductoTallaDto(ProductoTalla productoTalla) {
        return new ProductoTallaDto(
            productoTalla.getId(),
            productoTalla.getTalla(),
            productoTalla.getStock(),
            productoTalla.getProducto().getId() 
        );
    }


        public static List<ProductoTallaDto> toProductoTallaDtoList(List<ProductoTalla> ProductoTallaList) {
        return ProductoTallaList.stream()
                                 .map(ProductoTallaConversor::toProductoTallaDto)
                                 .collect(Collectors.toList());
    }


public static ProductoTalla toProductoTalla(ProductoTallaDto dto, Producto producto) {
    ProductoTalla productoTalla = new ProductoTalla();
    productoTalla.setId(dto.getId());
    productoTalla.setTalla(dto.getTalla());
    productoTalla.setStock(dto.getStock());
    productoTalla.setProducto(producto);  
    return productoTalla;
}

}