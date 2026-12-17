package com.urbanfit.urbanfit.model.entities;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductoImagenDao extends JpaRepository<ProductoImagen, Long> {

    List<ProductoImagen> findByProductoId(Long productoId);

}
