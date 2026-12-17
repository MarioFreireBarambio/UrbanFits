package com.urbanfit.urbanfit.rest.dtos;

import com.urbanfit.urbanfit.model.entities.Notificacion;

public class NotificacionConversor {

    private NotificacionConversor() {}

    public static NotificacionDto toDto(Notificacion notificacion) {

        if (notificacion == null) {
            return null;
        }

        return new NotificacionDto(
            notificacion.getId(),
            notificacion.getUsuario().getId(),
            notificacion.getProducto().getId(),
            notificacion.getMensaje(),
            notificacion.isLeido(),
            notificacion.getFechaCreacion(),
            notificacion.getProducto().getNombre()
        );

    }

}
