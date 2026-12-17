package com.urbanfit.urbanfit.rest.dtos;

import java.util.List;

public class CarritoDto {
    private Long id;
    private Long usuarioId;
    private List<LineaCarritoAndImagenDto> lineasCarrito;

    public CarritoDto(Long id, Long usuarioId, List<LineaCarritoAndImagenDto> lineasCarrito) {
        this.id = id;
        this.usuarioId = usuarioId;
        this.lineasCarrito = lineasCarrito;
    }

    public CarritoDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUsuarioId() {
        return usuarioId;
    }

    public void setUsuarioId(Long usuarioId) {
        this.usuarioId = usuarioId;
    }

    public List<LineaCarritoAndImagenDto> getLineasCarrito() {
        return lineasCarrito;
    }

    public void setLineasCarrito(List<LineaCarritoAndImagenDto> lineasCarrito) {
        this.lineasCarrito = lineasCarrito;
    }
}
