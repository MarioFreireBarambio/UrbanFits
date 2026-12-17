package com.urbanfit.urbanfit.model.entities;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ComentarioDao extends JpaRepository<Comentario, Long> {

    Optional<Comentario> findByUsuarioId(Long usuarioId);

    Optional<Comentario> findByProductoId(Long productoId);
}
