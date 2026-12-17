package com.urbanfit.urbanfit.model.services;

import java.io.IOException;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

import com.urbanfit.urbanfit.model.common.exceptions.DuplicateInstanceException;
import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.entities.Comentario;
import com.urbanfit.urbanfit.model.entities.Producto;
import com.urbanfit.urbanfit.model.entities.ProductoImagen;
import com.urbanfit.urbanfit.model.entities.ProductoTalla;

public interface ProductoService {

    public List<Producto> findByMarcaIdAndEstado(Long marcaId, Producto.EstadoType estado) throws InstanceNotFoundException;

    public Producto editarProducto(Long productoId, Producto producto, Long userId) throws IllegalArgumentException, InstanceNotFoundException;

    public List<ProductoTalla> actualizarTallas(Long productoId, List<ProductoTalla> tallas) throws InstanceNotFoundException;

    public Producto addProducto(Producto producto) throws IllegalArgumentException, DuplicateInstanceException;

    public void eliminarProducto(Long id) throws InstanceNotFoundException;

    public List<ProductoImagen> uploadImages(Long productoId, List<MultipartFile> files) throws IOException, InstanceNotFoundException;

    public List<ProductoImagen> uploadImagenes(Long productoId, List<MultipartFile> files) throws IOException, InstanceNotFoundException;

    public Producto findProducto(Long productoId) throws InstanceNotFoundException;

    public void addTallasToProducto(Long productoId, List<ProductoTalla> tallas) throws InstanceNotFoundException;

    public List<ProductoImagen> getProductoImagen(Long productoId) throws InstanceNotFoundException;

    public ProductoImagen getFirstProductoImagen(Long productoId) throws InstanceNotFoundException;

    public void eliminarProductoDeMarca(Long marcaId, Long productoId, Long userId) throws InstanceNotFoundException, IllegalArgumentException;

    public void eliminarImagen(Long imagenId);
    
    public Page<Producto> findProductosByFilters(String search, Producto.CategoryType category, Double minPrecio, Double maxPrecio, Pageable pageable) throws InstanceNotFoundException;

    public Page<Producto> findProductosByTalla(ProductoTalla.TallaType talla, Pageable pageable) ;

    public List<Producto> findByMarcaIdExcludingComingSoon(Long marcaId) throws InstanceNotFoundException;

    public void darLike(Long productoId, Long usuarioId) throws InstanceNotFoundException;

    public void quitarLike(Long productoId, Long usuarioId) throws InstanceNotFoundException;

    public Comentario anadirComentario(Long productoId, Long usuarioId, String contenido) throws InstanceNotFoundException;

    public Comentario editarComentario(Long comentarioId, Long usuarioId, String nuevoContenido) throws InstanceNotFoundException, IllegalArgumentException;

    public void eliminarComentario(Long comentarioId, Long usuarioId) throws InstanceNotFoundException, IllegalArgumentException;

    public Comentario findComentario( long comentarioId ) throws InstanceNotFoundException;

    public List<Producto> findBannedProducts() throws InstanceNotFoundException;
    
    }
