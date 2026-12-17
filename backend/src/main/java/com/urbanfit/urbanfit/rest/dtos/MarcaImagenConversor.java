package com.urbanfit.urbanfit.rest.dtos;

import com.urbanfit.urbanfit.model.entities.MarcaImagen;

public class MarcaImagenConversor {

    private MarcaImagenConversor() {}

    public static MarcaImagenDto toImagesDto(MarcaImagen imagen) {
        return new MarcaImagenDto(imagen.getMarca().getId(), imagen.getPath(), imagen.getType(), imagen.getImage());
    }

}
