package com.urbanfit.urbanfit.rest.dtos;

import java.util.ArrayList;
import java.util.List;

import jakarta.validation.constraints.NotNull;
    
    
public class MarcaDto {
    
    private Long id;

    @NotNull
    private Long userId;

    private String nombre;
    
    private String descripcion;
    
    private List<ProductoSummaryAndImagenDto> productosVenta = new ArrayList<>();    

    public MarcaDto() {}
    
    
    
    public MarcaDto(Long userId, String nombre, String descripcion) {
        this.userId = userId;
        this.nombre = nombre;
        this.descripcion = descripcion;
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
    
    
        public List<ProductoSummaryAndImagenDto> getProductosVenta() {
            return productosVenta;
        }
    
        public void setProductosVenta(List<ProductoSummaryAndImagenDto> productos) {

            this.productosVenta = productos;
        }
    

        public Long getUserId() {
            return userId;
        }

        public void setUserId(Long userId) {
            this.userId = userId;
        }
    }
    
    
