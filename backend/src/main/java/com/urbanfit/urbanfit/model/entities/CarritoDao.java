package com.urbanfit.urbanfit.model.entities;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;


public interface CarritoDao extends JpaRepository<Carrito, Long> {

    Optional<Carrito> findByUsuarioId(Long usuarioId);

}
