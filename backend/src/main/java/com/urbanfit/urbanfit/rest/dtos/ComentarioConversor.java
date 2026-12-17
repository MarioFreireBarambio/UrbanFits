package com.urbanfit.urbanfit.rest.dtos;

import com.urbanfit.urbanfit.model.entities.Comentario;

public class ComentarioConversor {

    private ComentarioConversor() {}

    public static ComentarioDto toDto(Comentario comentario) {
        return new ComentarioDto(
            comentario.getId(),
            comentario.getUsuario().getId(),
            comentario.getUsuario().getUserName(),
            comentario.getProducto().getId(),
            comentario.getComentario(),
            comentario.getFechaCreacion()
        );
    }

}
