package com.urbanfit.urbanfit.rest.dtos;

import java.util.List;

import com.urbanfit.urbanfit.model.entities.Producto.CategoryType;
import com.urbanfit.urbanfit.model.entities.Producto.EstadoType;


public class ProductoSummaryDto {
    private Long id;
    private String nombre;
    private Double precio;
    private CategoryType categoria;
    private EstadoType estado;
    private List <ProductoTallaDto> talla;
    private String nombreMarca;
    private Long marcaId;
    private Integer likes;



    public ProductoSummaryDto() {
    }


    public ProductoSummaryDto(Long id, String nombre, Double precio, CategoryType categoria, EstadoType estado, List <ProductoTallaDto>  talla, String nombreMarca, Long marcaId, Integer likes) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
        this.estado = estado;
        this.talla = talla;
        this.nombreMarca = nombreMarca;
        this.marcaId = marcaId;
        this.likes = likes;

    }


    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public Double getPrecio() {
        return precio;
    }

    public void setPrecio(Double precio) {
        this.precio = precio;
    }

    public CategoryType getCategoria() {
        return categoria;
    }

    public void setCategoria(CategoryType categoria) {
        this.categoria = categoria;
    }

    public EstadoType getEstado() {
        return estado;
    }

    public void setEstado(EstadoType estado) {
        this.estado = estado;
    }

    public List <ProductoTallaDto>  getTalla() {
        return talla;
    }

    public void setTalla(List<ProductoTallaDto> talla) {
        this.talla = talla;
    }

    public String getNombreMarca() {
        return nombreMarca;
    }

    public void setNombreMarca(String nombreMarca) {
        this.nombreMarca = nombreMarca;
    }

    public Long getMarcaId() {
        return marcaId;
    }

    public void setMarcaId(Long marcaId) {
        this.marcaId = marcaId;
    }

    public Integer getLikes() {
        return likes;
    }

    public void setLikes(Integer likes) {
        this.likes = likes;
    }
}
