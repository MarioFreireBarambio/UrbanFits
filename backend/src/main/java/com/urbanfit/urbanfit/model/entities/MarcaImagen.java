package com.urbanfit.urbanfit.model.entities;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "MarcaImagen")
public class MarcaImagen extends Image {

    private Marca marca;

    public MarcaImagen() {
        super();
    }

    public MarcaImagen(String path, String type, byte[] image, Marca marca) {
        super(path, type, image);
        this.marca = marca;
    }

    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "marca_id")
    public Marca getMarca() {
        return marca;
    }

    public void setMarca(Marca marca) {
        this.marca = marca;
    }
}

