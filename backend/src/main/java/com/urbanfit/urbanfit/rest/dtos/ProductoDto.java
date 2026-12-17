package com.urbanfit.urbanfit.rest.dtos;

import java.util.List;
import com.urbanfit.urbanfit.model.entities.Producto.CategoryType;
import com.urbanfit.urbanfit.model.entities.Producto.EstadoType;

public class ProductoDto {
    private Long id;
    private String nombre;
    private String descripcion;
    private Double precio;
    private CategoryType categoria;
    private EstadoType estado;
    private List<ProductoTallaDto> tallas;
    private Integer likes;
    private Long marcaId;
    private List<ComentarioDto> comentarios;
    private String nombreMarca;
    private List<Long> likesId;

    public ProductoDto() {
    }

    public ProductoDto(Long id, String nombre, String descripcion, Double precio, CategoryType categoria,
            EstadoType estado, List<ProductoTallaDto> tallas, Integer likes, Long marcaId, String nombreMarca, List<ComentarioDto> comentarios, List<Long> likesId) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = precio;
        this.categoria = categoria;
        this.estado = estado;
        this.tallas = tallas;
        this.likes = likes;
        this.marcaId = marcaId;
        this.nombreMarca = nombreMarca;
        this.comentarios = comentarios;
        this.likesId = likesId;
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

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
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

    public List<ProductoTallaDto> getTallas() {
        return tallas;
    }

    public void setTallas(List<ProductoTallaDto> tallas) {
        this.tallas = tallas;
    }

    public Integer getLikes() {
        return likes;
    }

    public void setLikes(Integer likes) {
        this.likes = likes;
    }

    public Long getMarcaId() {
        return marcaId;
    }

    public void setMarcaId(Long marcaId) {
        this.marcaId = marcaId;
    }

    public List<ComentarioDto> getComentarios() {
        return comentarios;
    }

    public void setComentarios(List<ComentarioDto> comentarios) {
        this.comentarios = comentarios;
    }

    public String getNombreMarca() {
        return nombreMarca;
    }

    public void setNombreMarca(String nombreMarca) {
        this.nombreMarca = nombreMarca;
    }

    public List<Long> getLikesId() {
        return likesId;
    }

    public void setLikesId(List<Long> likesId) {
        this.likesId = likesId;
    }
}
