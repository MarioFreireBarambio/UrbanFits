package com.urbanfit.urbanfit.rest.dtos;

import java.util.List;

import com.urbanfit.urbanfit.model.entities.Producto.CategoryType;
import com.urbanfit.urbanfit.model.entities.Producto.EstadoType;


public class ProductoAndImagenDto extends ProductoDto {

    private List<ProductoImagenDto> productoImagenDto;


    public ProductoAndImagenDto() {
        super();
    }

    public ProductoAndImagenDto(Long id, String nombre, String descripcion, Double precio,
                                CategoryType category, EstadoType estado,List<ProductoTallaDto> tallas, List<ProductoImagenDto> productoImagenDto, Integer likes, Long marcaId, String nombreMarca, List<ComentarioDto> comentarios, List<Long> likesId) {
        super(id, nombre, descripcion, precio, category, estado, tallas, likes, marcaId, nombreMarca, comentarios, likesId);
        this.productoImagenDto = productoImagenDto;
    }




    public List<ProductoImagenDto> getProductoImagenDto() {
        return productoImagenDto;
    }


    public void setProductoImagenDto(List<ProductoImagenDto> productoImagenDto) {
        this.productoImagenDto = productoImagenDto;
    }
}
