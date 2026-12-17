package com.urbanfit.urbanfit.model.entities;

import java.util.Date;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface LineaCarritoDao extends JpaRepository<LineaCarrito, Long> {

    List<LineaCarrito> findByFechaExpiracionBefore(Date fecha);

    Optional<LineaCarrito> findByCarritoIdAndProductoTallaId(Long carritoId, Long productoTallaId);

}
