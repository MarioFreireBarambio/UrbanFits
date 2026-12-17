package com.urbanfit.urbanfit.rest.dtos;

import com.urbanfit.urbanfit.model.entities.ProductoTalla.TallaType;

public class ProductoTallaDto {
    
    private Long id;
    private TallaType talla;
    private Integer stock;
    private Long productoId; 

    public ProductoTallaDto() {}

    public ProductoTallaDto(Long id, TallaType talla, Integer stock, Long productoId) {
        this.id = id;
        this.talla = talla;
        this.stock = stock;
        this.productoId = productoId;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public TallaType getTalla() {
        return talla;
    }

    public void setTalla(TallaType talla) {
        this.talla = talla;
    }

    public Integer getStock() {
        return stock;
    }

    public void setStock(Integer stock) {
        this.stock = stock;
    }

    public Long getProducto() {
        return productoId;
    }

    public void setProducto(Long productoId) {
        this.productoId = productoId;
    }
}

