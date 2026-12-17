package com.urbanfit.urbanfit.model.entities;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductoTallaDao extends JpaRepository<ProductoTalla, Long> {

    List<ProductoTalla> findByProductoId(Long productoId);

    Optional<ProductoTalla> findByProductoIdAndTalla(Long productoId, ProductoTalla.TallaType talla);

}
