package com.urbanfit.urbanfit.rest.dtos;

import java.util.Date;

public class LineaCarritoDto {

    private Long id;
    private Long productoTallaId;  
    private int quantity;
    private Double price;
    private Date fechaExpiracion;
    private String nombreProducto;
    private String nombreMarca;
    
    CarritoDto carrito;

    public LineaCarritoDto(Long id, Long productoTallaId, int quantity, Double price, Date fechaExpiracion, String nombreProducto, String nombreMarca) {
        this.id = id;
        this.productoTallaId = productoTallaId;
        this.quantity = quantity;
        this.price = price;
        this.fechaExpiracion = fechaExpiracion;
        this.nombreProducto = nombreProducto;
        this.nombreMarca = nombreMarca;
    }

    public LineaCarritoDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getProductoTallaId() {
        return productoTallaId;
    }

    public void setProductoTallaId(Long productoTallaId) {
        this.productoTallaId = productoTallaId;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public Date getFechaExpiracion() {
        return fechaExpiracion;
    }

    public void setFechaExpiracion(Date fechaExpiracion) {
        this.fechaExpiracion = fechaExpiracion;
    }

    public CarritoDto getCarrito() {
        return carrito;
    }

    public void setCarrito(CarritoDto carrito) {
        this.carrito = carrito;
    }

    public String getNombreProducto() {
        return nombreProducto;
    }

    public void setNombreProducto(String nombreProducto) {
        this.nombreProducto = nombreProducto;
    }

    public String getNombreMarca() {
        return nombreMarca;
    }

    public void setNombreMarca(String nombreMarca) {
        this.nombreMarca = nombreMarca;
    }
}

