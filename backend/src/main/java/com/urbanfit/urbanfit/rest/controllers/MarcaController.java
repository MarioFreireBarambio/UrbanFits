package com.urbanfit.urbanfit.rest.controllers;

import com.urbanfit.urbanfit.model.services.MarcaService;
import com.urbanfit.urbanfit.model.services.ProductoService;
import com.urbanfit.urbanfit.model.services.UsuarioService;
import com.urbanfit.urbanfit.rest.dtos.MarcaDto;
import com.urbanfit.urbanfit.rest.dtos.MarcaImagenConversor;
import com.urbanfit.urbanfit.rest.dtos.MarcaImagenDto;
import com.urbanfit.urbanfit.rest.dtos.ProductoAndImagenDto;
import com.urbanfit.urbanfit.rest.dtos.ProductoConversor;
import com.urbanfit.urbanfit.rest.dtos.ProductoDto;
import com.urbanfit.urbanfit.rest.dtos.ProductoSummaryAndImagenDto;
import jakarta.validation.Valid;

import com.urbanfit.urbanfit.rest.dtos.MarcaConversor;
import com.urbanfit.urbanfit.model.entities.Marca;
import com.urbanfit.urbanfit.model.entities.MarcaImagen;
import com.urbanfit.urbanfit.model.entities.Producto;
import com.urbanfit.urbanfit.model.entities.Producto.EstadoType;
import com.urbanfit.urbanfit.model.entities.ProductoImagen;
import com.urbanfit.urbanfit.model.entities.ProductoTalla;
import com.urbanfit.urbanfit.model.entities.Usuario;
import com.urbanfit.urbanfit.model.common.exceptions.DuplicateInstanceException;
import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpClientErrorException.Unauthorized;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;


/**
 * Controlador para la gestión de marcas.
 */
@RestController
@RequestMapping("/api/marcas")
public class MarcaController {

    @Autowired
    private MarcaService marcaService;

    @Autowired
    private UsuarioService userService; 

    @Autowired
    private ProductoService productoService; 


    @PostMapping("/crear")
    public MarcaDto crearMarca(
        @Valid 
        @RequestParam("nombre") String nombre,
        @RequestParam("descripcion") String descripcion,
        @RequestParam("userId") Long userId,
        @RequestParam(value = "image", required = false) MultipartFile multipartFile) throws DuplicateInstanceException, IllegalArgumentException, IOException, InstanceNotFoundException {

        MarcaDto marcaDto = new MarcaDto(userId, nombre, descripcion);  

        if (marcaDto.getNombre() == null || marcaDto.getNombre().isEmpty()) {
            throw new IllegalArgumentException("El nombre de la marca no puede estar vacío.");
        }
        if (marcaDto.getDescripcion() == null || marcaDto.getDescripcion().isEmpty()) {
            throw new IllegalArgumentException("La descripción no puede estar vacía.");
        }

        Usuario user = userService.findUsuario(marcaDto.getUserId());
        if (user == null) {
            throw new InstanceNotFoundException("Usuario no encontrado con el ID: " + marcaDto.getUserId(), user);
        }

        Marca nuevaMarca = MarcaConversor.toMarca(marcaDto);
        nuevaMarca.setUsuario(user);  

        Marca marcaCreada = marcaService.crearMarca(nuevaMarca);

        if (multipartFile != null && !multipartFile.isEmpty()) {
            marcaService.uploadMarcaImagen(marcaCreada.getId(), multipartFile);
        }

        MarcaDto responseMarcaDto = MarcaConversor.toMarcaDto(marcaCreada, productoService);

        return responseMarcaDto;
    }


    @GetMapping("/getImageMarca")
    public MarcaImagenDto getImageMarca(@RequestParam Long marcaId) throws InstanceNotFoundException {
        return MarcaImagenConversor.toImagesDto(marcaService.getMarcaImagen(marcaId));
    }


    

@GetMapping("/{id}")
public MarcaDto obtenerMarca(@PathVariable Long id) throws InstanceNotFoundException {
    Marca marca = marcaService.findMarca(id);

    
    List<ProductoSummaryAndImagenDto> productosVenta = productoService.findByMarcaIdExcludingComingSoon(marca.getId())
   
        .stream()
        .map(producto -> {
            try {
                ProductoImagen productoImagen = productoService.getFirstProductoImagen(producto.getId());
                return ProductoConversor.toProductoSummaryAndImagenDto(producto, productoImagen);
            } catch (InstanceNotFoundException e) {
                return ProductoConversor.toProductoSummaryAndImagenDto(producto, null);
            }
        })
        .collect(Collectors.toList());

    MarcaImagen marcaImagen = marcaService.getMarcaImagen(marca.getId());

    MarcaDto marcaDto = MarcaConversor.toMarcaImagenDto(marca, marcaImagen);
    marcaDto.setProductosVenta(productosVenta);

    return marcaDto;
}
    



 @GetMapping("/{id}/coming-soon")
public ResponseEntity<List<ProductoAndImagenDto>> obtenerProductosComingSoon(@PathVariable Long id) 
        throws InstanceNotFoundException {
    
    Marca marca = marcaService.findMarca(id);
    
    if (marca == null) {
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
    
    // Obtener todos los productos con estado COMING_SOON de la marca
    List<ProductoAndImagenDto> productosComingSoon = productoService
        .findByMarcaIdAndEstado(marca.getId(), EstadoType.COMING_SOON)
        .stream()
        .map(producto -> {
            try {
                List<ProductoImagen> productoImagenes = productoService.getProductoImagen(producto.getId());
                return ProductoConversor.toProductoAndImagenDto(producto, productoImagenes);
            } catch (InstanceNotFoundException e) {
                throw new RuntimeException("Producto no encontrado con ID: " + producto.getId(), e);
            }
        })
        .collect(Collectors.toList());
    
    return ResponseEntity.ok(productosComingSoon);
}



    @PostMapping("/{marcaId}/anadir-producto")
    public ResponseEntity<ProductoDto> anadirProductoAMarca(@PathVariable Long marcaId, @RequestBody @Valid ProductoDto productoDto) {
        try {

            Marca marca = marcaService.findMarca(marcaId);
    
            if (productoDto == null) {
                return new ResponseEntity<>(null, HttpStatus.BAD_REQUEST); 
            }
    
            Producto producto = ProductoConversor.toProducto(productoDto);
            producto.setMarca(marca);  
    
            Producto productoCreado = productoService.addProducto(producto);
    
            if (productoDto.getTallas() != null && !productoDto.getTallas().isEmpty()) {
                List<ProductoTalla> productoTallas = productoDto.getTallas().stream()
                    .map(tallaDto -> {
                        ProductoTalla productoTalla = new ProductoTalla();
                        productoTalla.setProducto(productoCreado); 
                        productoTalla.setTalla(tallaDto.getTalla());
                        productoTalla.setStock(tallaDto.getStock());
                        return productoTalla;
                    })
                    .collect(Collectors.toList());
    
                productoService.addTallasToProducto(productoCreado.getId(), productoTallas);
            }
    
            ProductoDto productoResponse = ProductoConversor.toProductoDto(productoCreado);
            return new ResponseEntity<>(productoResponse, HttpStatus.CREATED);
    
        } catch (InstanceNotFoundException e) {
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND); 
        } catch (IllegalArgumentException | DuplicateInstanceException e) {
            return new ResponseEntity<>(null, HttpStatus.BAD_REQUEST); 
        } catch (Exception e) {

            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
        


    @PostMapping("/{marcaId}/producto/{productoId}/anadir-imagenes")
    public ResponseEntity<ProductoDto> anadirImagenesAProducto(
            @PathVariable Long marcaId,
            @PathVariable Long productoId,
            @RequestParam("images") List<MultipartFile> files) throws IOException, InstanceNotFoundException {

        Producto producto = productoService.findProducto(productoId);

        if (!producto.getMarca().getId().equals(marcaId)) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }

        if (files == null || files.isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }

        List<ProductoImagen> images = productoService.uploadImages(productoId, files);

        ProductoDto productoAndImagenDto = ProductoConversor.toProductoAndImagenDto(producto, images);

        return ResponseEntity.status(HttpStatus.CREATED).body(productoAndImagenDto);
    }



    @PutMapping("/{marcaId}/editar")
    public MarcaDto editarMarca(
            @PathVariable Long marcaId,
            @RequestParam Long userId,
            @RequestParam(required = false) String nombre,
            @RequestParam(required = false) String descripcion,
            @RequestParam(value = "image", required = false) MultipartFile file) {
        try {
            Marca marcaEditada = marcaService.editarMarca(marcaId, userId, nombre, descripcion, file);
            MarcaImagen marcaImagen = marcaService.getMarcaImagen(marcaId);
            MarcaDto responseDto = MarcaConversor.toMarcaImagenDto(marcaEditada, marcaImagen);
            return responseDto;
        } catch (InstanceNotFoundException | IllegalArgumentException | IOException e) {
            return null;
        }
    }



    @PutMapping("/{marcaId}/editar/{productoId}")
    public ResponseEntity<ProductoDto> editarProductoDeMarca(
            @PathVariable Long productoId, 
            @PathVariable Long marcaId, 
            @RequestBody @Valid ProductoDto productoDto,
            @RequestHeader("userId") Long userId 
    ) {
        try {
            Marca marca = marcaService.findMarca(marcaId);

            Producto producto = ProductoConversor.toProducto(productoDto);
            producto.setMarca(marca);  

            Producto productoEditado = productoService.editarProducto(productoId, producto, userId);

            if (productoDto.getTallas() != null && !productoDto.getTallas().isEmpty()) {
                List<ProductoTalla> tallas = productoDto.getTallas().stream()
                    .map(tallaDto -> {
                        ProductoTalla productoTalla = new ProductoTalla();
                        productoTalla.setId(tallaDto.getId());
                        productoTalla.setTalla(tallaDto.getTalla());
                        productoTalla.setStock(tallaDto.getStock());
                        productoTalla.setProducto(productoEditado);  
                        return productoTalla;
                    })
                    .collect(Collectors.toList());

                productoService.actualizarTallas(productoId, tallas);
            }

            ProductoDto productoResponse = ProductoConversor.toProductoDto(productoEditado);
            return new ResponseEntity<>(productoResponse, HttpStatus.OK);

        } catch (InstanceNotFoundException e) {
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        } catch (IllegalArgumentException e) {
            return new ResponseEntity<>(null, HttpStatus.FORBIDDEN);
        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }


    @DeleteMapping("/{marcaId}/eliminar/{productoId}")
    public ResponseEntity<Long> eliminarProducto(@PathVariable Long marcaId, 
                                                 @PathVariable Long productoId, 
                                                 @RequestHeader("userId") Long userId) {
        try {
            productoService.eliminarProductoDeMarca(marcaId, productoId, userId);
            return ResponseEntity.ok(productoId); 
    
        } catch (InstanceNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Unauthorized e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    



    @PutMapping("/{marcaId}/editar-imagen/{productoId}")
    public ProductoAndImagenDto editarImagenProducto(
            @PathVariable Long marcaId,
            @PathVariable Long productoId,
            @RequestParam("files") List<MultipartFile> files) throws IOException, InstanceNotFoundException {
    
        Producto producto = productoService.findProducto(productoId);
    
        if (!producto.getMarca().getId().equals(marcaId)) {
            throw new IllegalArgumentException("El producto no pertenece a la marca especificada.");
        }
    
        List<ProductoImagen> images = productoService.uploadImagenes(productoId, files);
    
        return ProductoConversor.toProductoAndImagenDto(producto, images);
    }
    
    
    @DeleteMapping("/imagenes/{imageId}")
    public ResponseEntity<Long> eliminarImagen(@PathVariable Long imageId) {
        try {
            productoService.eliminarImagen(imageId);
            return ResponseEntity.ok(imageId); 
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                                 .body(null);
        }
    }
}



