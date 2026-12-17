package com.urbanfit.urbanfit.model.entities;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface MarcaDao extends JpaRepository<Marca, Long> {

    Optional<Marca> findByUsuarioId(Long usuarioId);

}
