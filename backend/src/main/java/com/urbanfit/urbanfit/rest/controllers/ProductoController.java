package com.urbanfit.urbanfit.rest.controllers;

import com.urbanfit.urbanfit.model.entities.Comentario;
import com.urbanfit.urbanfit.model.entities.Producto;
import com.urbanfit.urbanfit.model.entities.ProductoImagen;
import com.urbanfit.urbanfit.model.entities.ProductoTalla;
import com.urbanfit.urbanfit.model.services.ProductoService;
import com.urbanfit.urbanfit.rest.dtos.ComentarioConversor;
import com.urbanfit.urbanfit.rest.dtos.ComentarioDto;
import com.urbanfit.urbanfit.rest.dtos.ProductoAndImagenDto;
import com.urbanfit.urbanfit.rest.dtos.ProductoConversor;
import com.urbanfit.urbanfit.rest.dtos.ProductoSummaryAndImagenDto;
import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    @Autowired
    private ProductoService productoService;



    @GetMapping("/{id}/producto-details")
    public ProductoAndImagenDto obtenerProductoDetails(@PathVariable Long id) throws InstanceNotFoundException {
        Producto producto = productoService.findProducto(id);
        List<ProductoImagen> productoImagen = productoService.getProductoImagen(producto.getId());
        return ProductoConversor.toProductoAndImagenDto(producto, productoImagen);
    }



    @GetMapping("feed")
    public Page<ProductoSummaryAndImagenDto> obtenerProductos(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) ProductoTalla.TallaType talla,
            @RequestParam(required = false) Producto.CategoryType category,
            @RequestParam(required = false) Double minPrecio,
            @RequestParam(required = false) Double maxPrecio,
            @RequestParam(defaultValue = "0") int page,  
            @RequestParam(defaultValue = "10") int size 
    ) throws InstanceNotFoundException {
        
        Pageable pageable = PageRequest.of(page, size);
        
        Page<Producto> productosFiltrados;
        
        if (talla != null) {
            productosFiltrados = productoService.findProductosByTalla(talla, pageable);
        } else {
            productosFiltrados = productoService.findProductosByFilters(search, category, minPrecio, maxPrecio, pageable);
        }

        List<ProductoSummaryAndImagenDto> productosDto = productosFiltrados.stream()
                .map(producto -> {
                    try {
                        ProductoImagen productoImagen = productoService.getFirstProductoImagen(producto.getId());
                        return ProductoConversor.toProductoSummaryAndImagenDto(producto, productoImagen);
                    } catch (InstanceNotFoundException e) {
                        return ProductoConversor.toProductoSummaryAndImagenDto(producto, null);
                    }
                })
                .collect(Collectors.toList());

        return new PageImpl<>(productosDto, pageable, productosFiltrados.getTotalElements());
    }


    @PostMapping("/{id}/like")
    public void darLike(@PathVariable Long id, @RequestParam Long userId) throws InstanceNotFoundException {
        productoService.darLike(id, userId);
    }

    @DeleteMapping("/{id}/unlike")
    public void quitarLike(@PathVariable Long id, @RequestParam Long userId) throws InstanceNotFoundException {     
       productoService.quitarLike(id, userId);

    }


    @PostMapping("/{productoId}/comentario/crear")
    public ComentarioDto crearComentario(@PathVariable Long productoId, @RequestParam Long userId, @RequestParam String comentario) throws InstanceNotFoundException {

        Comentario nuevoComentario = productoService.anadirComentario( productoId, userId, comentario);
        return ComentarioConversor.toDto(nuevoComentario);
    }

    @PutMapping("/{comentarioId}/comentario/editar")
    public ComentarioDto editarComentario(@PathVariable Long comentarioId,  @RequestParam Long userId,  @RequestParam String comentario) throws InstanceNotFoundException {
        Comentario comentarioEditado = productoService.editarComentario( comentarioId, userId, comentario);
        return ComentarioConversor.toDto(comentarioEditado);
    }

    @DeleteMapping("/{comentarioId}/comentario/eliminar")
    public Long eliminarComentario(@PathVariable Long comentarioId, @RequestParam Long userId) throws InstanceNotFoundException {
        productoService.eliminarComentario(comentarioId, userId);
        return comentarioId;
    }

    /*  Obtener comentarios de un producto
    @GetMapping("/{productoId}/comentarios")
    public List<ComentarioDto> obtenerComentarios(@PathVariable Long productoId) throws InstanceNotFoundException {
        List<Comentario> comentarios = comentarioService.findComentariosByProductoId(productoId);
        return comentarios.stream()
                .map(ComentarioConversor::toComentarioDto)
                .collect(Collectors.toList());
    }
*/
}
    