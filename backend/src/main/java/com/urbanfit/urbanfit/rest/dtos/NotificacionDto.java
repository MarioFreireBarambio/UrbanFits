package com.urbanfit.urbanfit.rest.dtos;

import java.time.LocalDateTime;

public class NotificacionDto {

    private Long id;

    private Long usuarioId;

    private Long productoId;

    private String mensaje;

    private boolean leido;

    private LocalDateTime fechaCreacion;

    private String productoNombre;

    public NotificacionDto() {}

    public NotificacionDto(Long id, Long usuarioId, Long productoId, String mensaje, boolean leido, LocalDateTime fechaCreacion, String productoNombre) {
        this.id = id;
        this.usuarioId = usuarioId;
        this.productoId = productoId;
        this.mensaje = mensaje;
        this.leido = leido;
        this.fechaCreacion = fechaCreacion;
        this.productoNombre = productoNombre;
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

    public Long getProductoId() {
        return productoId;
    }

    public void setProductoId(Long productoId) {
        this.productoId = productoId;
    }

    public String getMensaje() {
        return mensaje;
    }

    public void setMensaje(String mensaje) {
        this.mensaje = mensaje;
    }

    public boolean isLeido() {
        return leido;
    }

    public void setLeido(boolean leido) {
        this.leido = leido;
    }

    public LocalDateTime getFechaCreacion() {
        return fechaCreacion;
    }

    public void setFechaCreacion(LocalDateTime fechaCreacion) {
        this.fechaCreacion = fechaCreacion;
    }

    public String getProductoNombre() {
        return productoNombre;
    }

    public void setProductoNombre(String productoNombre) {
        this.productoNombre = productoNombre;
    }
}
