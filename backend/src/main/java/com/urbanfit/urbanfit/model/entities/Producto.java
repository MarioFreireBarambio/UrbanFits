package com.urbanfit.urbanfit.model.entities;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name = "Producto")
public class Producto {

    public enum EstadoType {
        EN_VENTA,
        COMING_SOON,
        BANNED
    }

    public enum CategoryType {
        CAMISETA,
        SUDADERA,
        PANTALON,
        CHAQUETA
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nombre;
    private String descripcion;
    private Double precio;
    private CategoryType category;
    private EstadoType estado;
    private Integer likes;

    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "marca_id", nullable = false)
    private Marca marca;

    @OneToMany(mappedBy = "producto", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<ProductoImagen> imagenes = new ArrayList<>();

    @OneToMany(mappedBy = "producto", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<ProductoTalla> tallas = new ArrayList<>();

    @OneToMany(mappedBy = "producto", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<ProductoLike> likesProducto = new ArrayList<>();

    @OneToMany(mappedBy = "producto", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<Comentario> comentarios = new ArrayList<>();

    @OneToMany(mappedBy = "producto", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<Notificacion> notificaciones;

    public Producto() {}

    public Producto(String nombre, String descripcion, Double precio, CategoryType category, EstadoType estado, Marca marca) {
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = precio;
        this.category = category;
        this.estado = estado;
        this.marca = marca;
        this.likes = (estado == EstadoType.COMING_SOON) ? 0 : null;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }

    public Double getPrecio() { return precio; }
    public void setPrecio(Double precio) { this.precio = precio; }

    public CategoryType getCategory() { return category; }
    public void setCategory(CategoryType category) { this.category = category; }

    public EstadoType getEstado() { return estado; }
    public void setEstado(EstadoType estado) {
        this.estado = estado;
        if (estado == EstadoType.EN_VENTA) {
            this.likes = null;
        } else if (this.likes == null) {
            this.likes = 0;
        }
    }

    public Marca getMarca() { return marca; }
    public void setMarca(Marca marca) { this.marca = marca; }

    public List<ProductoTalla> getTallas() { return tallas; }
    public void setTallas(List<ProductoTalla> tallas) { this.tallas = tallas; }

    public List<ProductoLike> getLikesProducto() { return likesProducto; }
    public void setLikesProducto(List<ProductoLike> likesProducto) { this.likesProducto = likesProducto; }

    public Integer getLikes() {
        return (likesProducto == null) ? 0 : likesProducto.size();
    }

    public void setLikes(Integer likes) {
        if (this.estado == EstadoType.EN_VENTA) {
            throw new IllegalStateException("Los productos en venta no pueden tener likes.");
        }
        this.likes = likes;
    }

    public List<Comentario> getComentarios() {
        return comentarios;
    }

    public void setComentarios(List<Comentario> comentarios) {
        this.comentarios = comentarios;
    }

    public List<Notificacion> getNotificaciones() {
        return notificaciones;
    }

    public void setNotificaciones(List<Notificacion> notificaciones) {
        this.notificaciones = notificaciones;
    }
}