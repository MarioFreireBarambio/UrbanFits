
package com.urbanfit.urbanfit.rest.dtos;

public class MarcaAndImagenDto extends MarcaDto {

    private MarcaImagenDto marcaImagenDto;

    public MarcaAndImagenDto() {
        super();
    }

    public MarcaAndImagenDto(Long id, String nombre, String descripcion, MarcaImagenDto marcaImagenDto) {
        super(id, nombre, descripcion);
        this.marcaImagenDto = marcaImagenDto;
    }

    public MarcaImagenDto getMarcaImageDto() {
        return marcaImagenDto;
    }

    public void setMarcaImagenDto(MarcaImagenDto marcaImagenDto) {
        this.marcaImagenDto = marcaImagenDto;
    }
}

