package com.urbanfit.urbanfit.rest.dtos;

import java.util.List;

import com.urbanfit.urbanfit.model.entities.Producto.CategoryType;
import com.urbanfit.urbanfit.model.entities.Producto.EstadoType;


public class ProductoSummaryAndImagenDto extends ProductoSummaryDto {

    private ProductoImagenDto productoImagenDto;


    public ProductoSummaryAndImagenDto() {
        super();
    }

    public ProductoSummaryAndImagenDto(Long id, String nombre, Double precio, CategoryType category, EstadoType estado, List <ProductoTallaDto>  talla, ProductoImagenDto productoImagenDto, String nombreMarca, Long marcaId, Integer likes)
    {
        super(id, nombre, precio, category, estado, talla, nombreMarca, marcaId, likes);
        this.productoImagenDto = productoImagenDto;
    }




    public ProductoImagenDto getProductoSummaryAndImagenDto() {
        return productoImagenDto;
    }


    public void setProductoSummaryAndImagenDto(ProductoImagenDto productoImagenDto) {
        this.productoImagenDto = productoImagenDto;
    }
}
