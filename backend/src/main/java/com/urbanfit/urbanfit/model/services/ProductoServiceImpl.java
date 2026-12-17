package com.urbanfit.urbanfit.model.services;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import java.util.stream.Collectors;
import java.util.ArrayList;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.util.StringUtils;


import com.urbanfit.urbanfit.model.common.exceptions.DuplicateInstanceException;
import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.entities.Comentario;
import com.urbanfit.urbanfit.model.entities.ComentarioDao;
import com.urbanfit.urbanfit.model.entities.Marca;
import com.urbanfit.urbanfit.model.entities.Producto;
import com.urbanfit.urbanfit.model.entities.ProductoDao;
import com.urbanfit.urbanfit.model.entities.ProductoImagen;
import com.urbanfit.urbanfit.model.entities.ProductoImagenDao;
import com.urbanfit.urbanfit.model.entities.ProductoLike;
import com.urbanfit.urbanfit.model.entities.ProductoLikeDao;
import com.urbanfit.urbanfit.model.entities.ProductoTalla;
import com.urbanfit.urbanfit.model.entities.ProductoTallaDao;
import com.urbanfit.urbanfit.model.entities.Usuario;
import com.urbanfit.urbanfit.model.entities.UsuarioDao;

import jakarta.transaction.Transactional;

@Service
@Transactional
public class ProductoServiceImpl implements ProductoService {


    @Autowired
    private UsuarioDao usuarioDao;

    @Autowired
    private ProductoLikeDao productoLikeDao;

    @Autowired
    private ProductoDao productoDao;

    @Autowired
    private ProductoImagenDao productoImagenDao;

    @Autowired
    private ProductoTallaDao productoTallaDao;

    @Autowired
    private ComentarioDao comentarioDao;



   @Override
    public List<Producto> findByMarcaIdAndEstado(Long marcaId, Producto.EstadoType estado) throws InstanceNotFoundException {
        return productoDao.findByMarcaIdAndEstado(marcaId, estado);
    }


    @Override
    public List<Producto> findByMarcaIdExcludingComingSoon(Long marcaId) throws InstanceNotFoundException {

        List<Producto> productos = productoDao.findByMarcaId(marcaId);

        return productos.stream()
                .filter(producto -> !producto.getEstado().equals(Producto.EstadoType.COMING_SOON))
                .collect(Collectors.toList());
    }


    @Override
    public Producto addProducto(Producto producto) throws IllegalArgumentException, DuplicateInstanceException {
        validarProducto(producto);

        return productoDao.save(producto);
    }
    
    public void addTallasToProducto(Long productoId, List<ProductoTalla> tallas) throws InstanceNotFoundException {
        Producto producto = productoDao.findById(productoId)
                .orElseThrow(() -> new InstanceNotFoundException("Producto no encontrado", productoId));
    
        for (ProductoTalla talla : tallas) {
            talla.setProducto(producto); 
            
            Optional<ProductoTalla> existingTalla = productoTallaDao.findByProductoIdAndTalla(producto.getId(), talla.getTalla());
            
            if (!existingTalla.isPresent()) {

                productoTallaDao.save(talla);
            }
        }
    }
    

    @Transactional
    public Producto editarProducto(Long productoId, Producto producto, Long userId) throws IllegalArgumentException, InstanceNotFoundException {

        Producto productoExistente = productoDao.findById(productoId)
        .orElseThrow(() -> new InstanceNotFoundException("Producto", productoId));

        Marca marca = productoExistente.getMarca();
            
        if (marca.getUsuario().getId() != userId) {
            throw new IllegalArgumentException("El usuario no tiene permiso para editar esta marca");
        }

        productoExistente.setNombre(producto.getNombre());
        productoExistente.setDescripcion(producto.getDescripcion());
        productoExistente.setPrecio(producto.getPrecio());
        productoExistente.setCategory(producto.getCategory());
        productoExistente.setEstado(producto.getEstado());

        return productoDao.save(productoExistente);
    }



    @Override
    public List<ProductoTalla> actualizarTallas(Long productoId, List<ProductoTalla> tallas) throws InstanceNotFoundException {

        Producto producto = productoDao.findById(productoId)
        .orElseThrow(() -> new InstanceNotFoundException("Producto", productoId));

        List<ProductoTalla> tallasExistentes = productoTallaDao.findByProductoId(productoId);

        List<ProductoTalla> tallasAEliminar = tallasExistentes.stream()
                .filter(tallaExistente -> !tallas.stream()
                        .anyMatch(talla -> talla.getTalla() == tallaExistente.getTalla()))
                .collect(Collectors.toList());

        productoTallaDao.deleteAll(tallasAEliminar);

        for (ProductoTalla talla : tallas) {

            ProductoTalla tallaExistente = productoTallaDao.findByProductoIdAndTalla(productoId, talla.getTalla())
                    .orElse(null);

            if (tallaExistente != null) {

                tallaExistente.setStock(talla.getStock());
                productoTallaDao.save(tallaExistente);
            } else {

                talla.setProducto(producto);
                productoTallaDao.save(talla);
            }
        }


        return productoTallaDao.findByProductoId(productoId);
    }




    @Override
    public void eliminarProducto(Long id) throws InstanceNotFoundException {
        Producto producto = productoDao.findById(id)
                .orElseThrow(() -> new InstanceNotFoundException("productoDelete", Producto.class));

        productoDao.delete(producto);
    }


    public List<ProductoImagen> uploadImages(Long productoId, List<MultipartFile> files) throws IOException, InstanceNotFoundException {
        Producto producto = productoDao.findById(productoId)
                .orElseThrow(() -> new InstanceNotFoundException("Producto no encontrado", productoId));
    
        List<ProductoImagen> existingImages = productoImagenDao.findByProductoId(productoId);
        if (existingImages != null && !existingImages.isEmpty()) {
            productoImagenDao.deleteAll(existingImages);
        }
    
        List<ProductoImagen> images = new ArrayList<>();
        for (MultipartFile file : files) {
            String path = StringUtils.cleanPath(file.getOriginalFilename());
            String type = StringUtils.cleanPath(file.getContentType());
            byte[] img = file.getBytes();
    
            ProductoImagen newImg = new ProductoImagen(path, type, img, producto);
            images.add(newImg);
        }
    
        productoImagenDao.saveAll(images);
        return images;
    }
    
    public List<ProductoImagen> uploadImagenes(Long productoId, List<MultipartFile> files) throws IOException, InstanceNotFoundException {
        Producto producto = productoDao.findById(productoId)
                .orElseThrow(() -> new InstanceNotFoundException("Producto no encontrado", productoId));
    
        productoImagenDao.findByProductoId(productoId);
    
        List<ProductoImagen> images = new ArrayList<>();
    
        for (MultipartFile file : files) {
            String path = StringUtils.cleanPath(file.getOriginalFilename());
            String type = StringUtils.cleanPath(file.getContentType());
            byte[] img = file.getBytes();
    
            ProductoImagen newImg = new ProductoImagen(path, type, img, producto);
            images.add(newImg);
        }
    
        productoImagenDao.saveAll(images);
    
        return productoImagenDao.findByProductoId(productoId); 
    }
    
    

    private void validarProducto(Producto producto) throws IllegalArgumentException {
        if (producto.getNombre() == null || producto.getNombre().isEmpty()) {
            throw new IllegalArgumentException("El nombre del producto no puede ser nulo o vacío.");
        }
        if (producto.getDescripcion() == null || producto.getDescripcion().isEmpty()) {
            throw new IllegalArgumentException("La descripción del producto no puede ser nula o vacía.");
        }
        if (producto.getPrecio() == null || producto.getPrecio() <= 0) {
            throw new IllegalArgumentException("El precio del producto debe ser mayor a 0.");
        }
        if (producto.getCategory() == null) {
            throw new IllegalArgumentException("La categoría del producto no puede ser nula.");
        }
        if (producto.getEstado() == null) {
            throw new IllegalArgumentException("El estado del producto no puede ser nulo.");
        }
    }

    @Override
    public Producto findProducto(Long productoId) throws InstanceNotFoundException {
        return productoDao.findById(productoId).orElseThrow(() -> new InstanceNotFoundException("project.entities.producto", productoId));
    }

    @Override
    public List<ProductoImagen> getProductoImagen(Long productoId) throws InstanceNotFoundException {
        List<ProductoImagen> productoImagen = productoImagenDao.findByProductoId(productoId);

        if (productoImagen == null) {
            throw new InstanceNotFoundException("productoImagenes", productoId);
        }
        return productoImagen;
    }

    public ProductoImagen getFirstProductoImagen(Long productoId) throws InstanceNotFoundException {
        List<ProductoImagen> productoImagenes = productoImagenDao.findByProductoId(productoId);
    
        if (productoImagenes == null || productoImagenes.isEmpty()) {
            throw new InstanceNotFoundException("No se encontraron imágenes para el producto", productoId);
        }
    
        return productoImagenes.get(0);
    }

    @Transactional
    public void eliminarProductoDeMarca(Long marcaId, Long productoId, Long userId) throws InstanceNotFoundException, IllegalArgumentException {

        Producto producto = productoDao.findById(productoId)
                .orElseThrow(() -> new InstanceNotFoundException("Producto no encontrado", productoId));

        Marca marca = producto.getMarca();

        if (!marca.getId().equals(marcaId)) {
            throw new IllegalArgumentException("El producto no pertenece a la marca especificada");
        }

        if (!marca.getUsuario().getId().equals(userId)) {
            throw new IllegalArgumentException("El usuario no tiene permisos para eliminar este producto");
        }

        productoDao.delete(producto);
    }




    @Override
    public void eliminarImagen(Long imagenId) {

        Optional<ProductoImagen> imagenOptional = productoImagenDao.findById(imagenId);
        
        if (imagenOptional.isPresent()) {
            ProductoImagen imagen = imagenOptional.get();
            
            productoImagenDao.delete(imagen);
        } else {
            throw new RuntimeException("Imagen no encontrada con id: " + imagenId);
        }
    }



    public Page<Producto> findProductosByFilters(String search, Producto.CategoryType category, Double minPrecio, Double maxPrecio, Pageable pageable) 
        throws InstanceNotFoundException {

    Page<Producto> productos = productoDao.findBySearchAndFilters(search, category, minPrecio, maxPrecio, pageable);

    if (productos.isEmpty()) {
        throw new InstanceNotFoundException("No se encontraron productos con los filtros proporcionados.", productos);
    }

    return productos;
    }


    public Page<Producto> findProductosByTalla(ProductoTalla.TallaType talla, Pageable pageable) {

        return productoDao.findByTalla(talla, pageable);
    }



    public void darLike(Long productoId, Long usuarioId) throws InstanceNotFoundException {
        Producto producto = productoDao.findById(productoId)
                .orElseThrow(() -> new InstanceNotFoundException("Producto", productoId));
        
        Usuario usuario = usuarioDao.findById(usuarioId)
                .orElseThrow(() -> new InstanceNotFoundException("Usuario", usuarioId));


                Optional<ProductoLike> productoLike = productoLikeDao.findByProductoIdAndUsuarioId(productoId, usuarioId);

        if (!productoLike.isPresent()) {

            ProductoLike nuevoLike = new ProductoLike();
            nuevoLike.setProducto(producto);
            nuevoLike.setUsuario(usuario);
            productoLikeDao.save(nuevoLike);

            producto.setLikes(producto.getLikes());
            productoDao.save(producto);
        } else {
            throw new IllegalArgumentException("El usuario ya ha dado like a este producto.");
        }
    }


    public void quitarLike(Long productoId, Long usuarioId) throws InstanceNotFoundException {

        Producto producto = productoDao.findById(productoId)
                .orElseThrow(() -> new InstanceNotFoundException("Producto", productoId));
        
        usuarioDao.findById(usuarioId).orElseThrow(() -> new InstanceNotFoundException("Usuario", usuarioId));
    
        Optional<ProductoLike> productoLike = productoLikeDao.findByProductoIdAndUsuarioId(productoId, usuarioId);
    
        if (productoLike.isPresent()) {

            productoLikeDao.deleteByProductoIdAndUsuarioId(productoId, usuarioId);
            productoDao.save(producto);
            
        } else {
            throw new InstanceNotFoundException("Like no encontrado para este producto y usuario", usuarioId);
        }
    }




    @Override
    public Comentario anadirComentario(Long productoId, Long usuarioId, String contenido) throws InstanceNotFoundException {
        Producto producto = productoDao.findById(productoId)
            .orElseThrow(() -> new InstanceNotFoundException("Producto no encontrado", productoId));
        
        Usuario usuario = usuarioDao.findById(usuarioId)
            .orElseThrow(() -> new InstanceNotFoundException("Usuario no encontrado", usuarioId));

        Comentario comentario = new Comentario();
        comentario.setProducto(producto);
        comentario.setUsuario(usuario);
        comentario.setComentario(contenido);
        comentario.setFechaCreacion(LocalDateTime.now());

        return comentarioDao.save(comentario);
    }


    @Override
    public Comentario editarComentario(Long comentarioId, Long usuarioId, String nuevoContenido) throws InstanceNotFoundException, IllegalArgumentException {
        Comentario comentario = comentarioDao.findById(comentarioId)
            .orElseThrow(() -> new InstanceNotFoundException("Comentario no encontrado", comentarioId));

        if (!comentario.getUsuario().getId().equals(usuarioId)) {
            throw new IllegalArgumentException("No tienes permiso para editar este comentario");
        }

        comentario.setComentario(nuevoContenido);
        comentario.setFechaCreacion(LocalDateTime.now());
        return comentarioDao.save(comentario);
    }

    @Override
    public void eliminarComentario(Long comentarioId, Long usuarioId) throws InstanceNotFoundException, IllegalArgumentException {
        Comentario comentario = comentarioDao.findById(comentarioId)
            .orElseThrow(() -> new InstanceNotFoundException("Comentario no encontrado", comentarioId));

        if (!comentario.getUsuario().getId().equals(usuarioId)) {
            throw new IllegalArgumentException("No tienes permiso para eliminar este comentario");
        }

        comentarioDao.delete(comentario);
    }

    @Override
    public Comentario findComentario( long comentarioId ) throws InstanceNotFoundException {
        return comentarioDao.findById(comentarioId)
            .orElseThrow(() -> new InstanceNotFoundException("Comentario no encontrado", comentarioId));
    }


    @Override
    public List<Producto> findBannedProducts() throws InstanceNotFoundException {
        return productoDao.findByEstado(Producto.EstadoType.BANNED);
    }

}

