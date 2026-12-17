package com.urbanfit.urbanfit.rest.dtos;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

import com.urbanfit.urbanfit.model.entities.Producto;
import com.urbanfit.urbanfit.model.entities.ProductoImagen;
import com.urbanfit.urbanfit.model.entities.ProductoTalla;

public class ProductoConversor {

    private ProductoConversor() {}

    public static ProductoDto toProductoDto(Producto producto) {
        ProductoDto dto = new ProductoDto();
        dto.setId(producto.getId());
        dto.setNombre(producto.getNombre());
        dto.setDescripcion(producto.getDescripcion());
        dto.setPrecio(producto.getPrecio());
        dto.setCategoria(producto.getCategory());
        dto.setEstado(producto.getEstado());

        if (producto.getTallas() != null) {
            dto.setTallas(
                producto.getTallas().stream()
                    .map(ProductoTallaConversor::toProductoTallaDto)
                    .collect(Collectors.toList())
            );
        }

        return dto;
    }

    public static Producto toProducto(ProductoDto dto) {
        Producto producto = new Producto();
        producto.setNombre(dto.getNombre());
        producto.setDescripcion(dto.getDescripcion());
        producto.setPrecio(dto.getPrecio());
        producto.setCategory(dto.getCategoria());
        producto.setEstado(dto.getEstado());
    
        // Convertir las tallas usando el DTO de ProductoTalla
        if (dto.getTallas() != null) {
            List<ProductoTalla> tallas = dto.getTallas().stream()
                .map(tallaDto -> ProductoTallaConversor.toProductoTalla(tallaDto, producto))
                .collect(Collectors.toList());
            producto.setTallas(tallas);
        }
    
        return producto;
    }

    public static ProductoAndImagenDto toProductoAndImagenDto(Producto producto, List<ProductoImagen> productoImagenes) {
        if (producto == null) {
            return null;
        }

        List<ProductoImagenDto> productoImagenDtos = productoImagenes != null
            ? productoImagenes.stream()
                .map(ProductoImagenConversor::toProductoImagenDto)
                .collect(Collectors.toList())
            : Collections.emptyList();

        List<ProductoTallaDto> tallas = ProductoTallaConversor.toProductoTallaDtoList(producto.getTallas());

        List<ComentarioDto> comentarios = producto.getComentarios() != null
            ? producto.getComentarios().stream()
                .map(ComentarioConversor::toDto)
                .collect(Collectors.toList())
            : Collections.emptyList();

        return new ProductoAndImagenDto(
            producto.getId(),
            producto.getNombre(),
            producto.getDescripcion(),
            producto.getPrecio(),
            producto.getCategory(),
            producto.getEstado(),
            tallas,
            productoImagenDtos,
            producto.getLikes(),
            producto.getMarca().getId(),
            producto.getMarca().getNombre(),
            comentarios,
            producto.getLikesProducto().stream()
                .map(productoLike -> productoLike.getUsuario().getId())
                .collect(Collectors.toList())
        );
    }

    public static ProductoSummaryAndImagenDto toProductoSummaryAndImagenDto(Producto producto, ProductoImagen productoImagen) {
        if (producto == null) {
            return null;
        }

        ProductoImagenDto productoImagenDto = productoImagen != null
            ? new ProductoImagenDto(

                productoImagen.getId(),
                productoImagen.getPath(),
                productoImagen.getType(),
                productoImagen.getImage()
              )
            : null;

        return new ProductoSummaryAndImagenDto(
            producto.getId(),
            producto.getNombre(),
            producto.getPrecio(),
            producto.getCategory(),
            producto.getEstado(),
            ProductoTallaConversor.toProductoTallaDtoList(producto.getTallas()),
            productoImagenDto,
            producto.getMarca().getNombre(),
            producto.getMarca().getId(),
            producto.getLikes()

        );
    }

}
