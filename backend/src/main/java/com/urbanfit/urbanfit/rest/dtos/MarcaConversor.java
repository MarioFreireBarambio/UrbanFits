package com.urbanfit.urbanfit.rest.dtos;

import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.entities.Marca;
import com.urbanfit.urbanfit.model.entities.MarcaImagen;
import com.urbanfit.urbanfit.model.entities.ProductoImagen;
import com.urbanfit.urbanfit.model.services.ProductoService;

import java.util.List;
import java.util.stream.Collectors;

public class MarcaConversor {

/*     public static MarcaDto toMarcaDto(Marca marca) {
        MarcaDto dto = new MarcaDto();
        dto.setId(marca.getId());
        dto.setNombre(marca.getNombre());
        dto.setDescripcion(marca.getDescripcion());

        Optional.ofNullable(marca.getProductos())
                .ifPresent(productos -> dto.setProductosVenta(
                        productos.stream()
                                 .map(ProductoConversor::toProductoDto)
                                 .collect(Collectors.toList())
                ));

        return dto;
    }
*/


public static MarcaDto toMarcaDto(Marca marca, ProductoService productoService) {
    MarcaDto dto = new MarcaDto();
    dto.setId(marca.getId());
    dto.setUserId(marca.getUsuario().getId()); // Asegúrate de que Marca tiene un usuario asociado
    dto.setNombre(marca.getNombre());
    dto.setDescripcion(marca.getDescripcion());

    if (marca.getProductos() != null) {
        List<ProductoSummaryAndImagenDto> productosVenta = marca.getProductos().stream()
            .map(producto -> {
                try {
                    ProductoImagen productoImagen = productoService.getFirstProductoImagen(producto.getId());
                    return ProductoConversor.toProductoSummaryAndImagenDto(producto, productoImagen);
                } catch (InstanceNotFoundException e) {
                    return ProductoConversor.toProductoSummaryAndImagenDto(producto, null);
                }
            })
            .collect(Collectors.toList());

        dto.setProductosVenta(productosVenta);
    }

    return dto;
}


    public static MarcaAndImagenDto toMarcaImagenDto(Marca marca, MarcaImagen marcaImagen) {
        if (marca == null) {
            return null;
        }

        MarcaImagenDto marcaImagenDto = MarcaImagenConversor.toImagesDto(marcaImagen);

        return new MarcaAndImagenDto(
            marca.getId(),
            marca.getNombre(),
            marca.getDescripcion(),
            marcaImagenDto);
    }



    public static Marca toMarca(MarcaDto dto) {
        Marca marca = new Marca();
        marca.setNombre(dto.getNombre());
        marca.setDescripcion(dto.getDescripcion());

        return marca;
    }
}
