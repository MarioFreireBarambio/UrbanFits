package com.urbanfit.urbanfit.rest.dtos;

import java.util.Date;

public class LineaCarritoAndImagenDto extends LineaCarritoDto {

    private ProductoImagenDto productoImagenDto; 
    


    public LineaCarritoAndImagenDto() {
        super();
    }

    public LineaCarritoAndImagenDto(Long id, Long productoTallaId, int quantity, Double price, Date fecha_expiracion, String nombreProducto, String nombreMarca, ProductoImagenDto productoImagenDto) {
        super(id, productoTallaId, quantity, price, fecha_expiracion, nombreProducto, nombreMarca);
        this.productoImagenDto = productoImagenDto;
    }



    public ProductoImagenDto getProductoSummaryAndImagenDto() {
        return productoImagenDto;
    }


    public void setProductoSummaryAndImagenDto(ProductoImagenDto productoImagenDto) {
        this.productoImagenDto = productoImagenDto;
    }
}
