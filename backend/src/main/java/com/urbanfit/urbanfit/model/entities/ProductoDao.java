package com.urbanfit.urbanfit.model.entities;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductoDao extends JpaRepository<Producto, Long> {
    
    List<Producto> findByMarcaId(Long marcaId);
    
    List<Producto> findByEstado(Producto.EstadoType estado);

    @Query("SELECT p FROM Producto p " +
           "JOIN ProductoTalla pt ON pt.producto.id = p.id " +
           "WHERE pt.talla = :talla")
    Page<Producto> findByTalla(@Param("talla") ProductoTalla.TallaType talla, Pageable pageable);

    List<Producto> findByMarcaIdAndEstado(Long marcaId, Producto.EstadoType estado);

    
    @Query("SELECT p FROM Producto p " +
       "LEFT JOIN p.marca m " +
       "WHERE (:search IS NULL OR LOWER(p.nombre) LIKE LOWER(CONCAT('%', :search, '%')) " +
       "       OR LOWER(m.nombre) LIKE LOWER(CONCAT('%', :search, '%'))) " +
       "AND (:category IS NULL OR p.category = :category) " +
       "AND (:minPrecio IS NULL OR p.precio >= :minPrecio) " +
       "AND (:maxPrecio IS NULL OR p.precio <= :maxPrecio)")
    Page<Producto> findBySearchAndFilters(@Param("search") String search,
                                        @Param("category") Producto.CategoryType category,
                                        @Param("minPrecio") Double minPrecio,
                                        @Param("maxPrecio") Double maxPrecio,
                                        Pageable pageable);

}