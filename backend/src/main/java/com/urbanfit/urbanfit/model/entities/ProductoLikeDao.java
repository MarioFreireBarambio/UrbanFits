package com.urbanfit.urbanfit.model.entities;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductoLikeDao extends JpaRepository<ProductoLike, Long> {

    
    Optional<ProductoLike> findByProductoIdAndUsuarioId(Long productoId, Long usuarioId);
    
    void deleteByProductoIdAndUsuarioId(Long productoId, Long usuarioId);
}
    
