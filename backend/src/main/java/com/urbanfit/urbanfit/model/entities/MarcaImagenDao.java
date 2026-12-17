package com.urbanfit.urbanfit.model.entities;

import org.springframework.data.jpa.repository.JpaRepository;

public interface MarcaImagenDao extends JpaRepository<MarcaImagen, Long> {

    boolean existsByMarcaId(Long marcaId);

    MarcaImagen findByMarcaId(Long marcaId);

}
