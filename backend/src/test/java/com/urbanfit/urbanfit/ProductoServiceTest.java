package com.urbanfit.urbanfit;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import com.urbanfit.urbanfit.model.common.exceptions.DuplicateInstanceException;
import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.entities.Comentario;
import com.urbanfit.urbanfit.model.entities.Marca;
import com.urbanfit.urbanfit.model.entities.Producto;
import com.urbanfit.urbanfit.model.entities.ProductoDao;
import com.urbanfit.urbanfit.model.entities.ProductoImagen;
import com.urbanfit.urbanfit.model.entities.ProductoLike;
import com.urbanfit.urbanfit.model.entities.ProductoLikeDao;
import com.urbanfit.urbanfit.model.entities.ProductoTalla;
import com.urbanfit.urbanfit.model.entities.Usuario;
import com.urbanfit.urbanfit.model.services.ProductoService;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Optional;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class ProductoServiceTest {

    @Autowired
    private ProductoService productoService;

    @Autowired
    private ProductoDao productoDao;

    @Autowired
    private ProductoLikeDao productoLikeDao;

    private Producto producto;
    private Usuario usuario;
    private Marca marca;

    @BeforeEach
    void setUp() {
        usuario = new Usuario();
        usuario.setId(1L);
        usuario.setFirstName("TestUser");
        
        marca = new Marca();
        marca.setId(1L);
        marca.setNombre("Test Marca");
        marca.setUsuario(usuario);
        
        producto = new Producto();
        producto.setNombre("Test Producto");
        producto.setDescripcion("Test Description");
        producto.setPrecio(100.0);
        producto.setCategory(Producto.CategoryType.CAMISETA);
        producto.setEstado(Producto.EstadoType.COMING_SOON);
        producto.setMarca(marca);
    }

    @Test
    void testAddProducto() throws IllegalArgumentException, DuplicateInstanceException {
        Producto savedProducto = productoService.addProducto(producto);
        
        assertNotNull(savedProducto);
        assertEquals("Test Producto", savedProducto.getNombre());
    }


    @Test
    void testFindProducto() throws InstanceNotFoundException, IllegalArgumentException, DuplicateInstanceException {
        Producto savedProducto = productoService.addProducto(producto);
        
        Producto foundProducto = productoService.findProducto(savedProducto.getId());
        
        assertNotNull(foundProducto);
        assertEquals(savedProducto.getId(), foundProducto.getId());
    }

    @Test
    void testEditarProducto() throws IllegalArgumentException, InstanceNotFoundException, DuplicateInstanceException {
        Producto savedProducto = productoService.addProducto(producto);
        savedProducto.setDescripcion("Updated Description");
        
        Producto updatedProducto = productoService.editarProducto(savedProducto.getId(), savedProducto, usuario.getId());
        
        assertNotNull(updatedProducto);
        assertEquals("Updated Description", updatedProducto.getDescripcion());
    }

    @Test
    void testEditarProductoUnauthorized() throws IllegalArgumentException, InstanceNotFoundException, DuplicateInstanceException {
        Producto savedProducto = productoService.addProducto(producto);
        
        Usuario otroUsuario = new Usuario();
        otroUsuario.setId(2L);
        
        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
            productoService.editarProducto(savedProducto.getId(), savedProducto, otroUsuario.getId());
        });
        
        assertEquals("El usuario no tiene permiso para editar esta marca", exception.getMessage());
    }


    @Test
    void testUploadImages() throws Exception {
        Producto savedProducto = productoService.addProducto(producto);
        MultipartFile file = new MockMultipartFile("file", "test.jpg", "image/jpeg", new byte[1]);
        
        List<ProductoImagen> images = productoService.uploadImages(savedProducto.getId(), List.of(file));
        
        assertNotNull(images);
        assertEquals(1, images.size());
    }


    @Test
    void testDarLike() throws InstanceNotFoundException, IllegalArgumentException, DuplicateInstanceException {
        Producto savedProducto = productoService.addProducto(producto);
        
        productoService.darLike(savedProducto.getId(), usuario.getId());
        
        ProductoLike productoLike = productoLikeDao.findByProductoIdAndUsuarioId(savedProducto.getId(), usuario.getId()).orElse(null);
        
        assertNotNull(productoLike);
    }

    @Test
    void testDarLikeAlreadyGiven() throws InstanceNotFoundException, IllegalArgumentException, DuplicateInstanceException {
        Producto savedProducto = productoService.addProducto(producto);
        productoService.darLike(savedProducto.getId(), usuario.getId());
        
        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
            productoService.darLike(savedProducto.getId(), usuario.getId());
        });
        
        assertEquals("El usuario ya ha dado like a este producto.", exception.getMessage());
    }

    @Test
    void testQuitarLike() throws InstanceNotFoundException, IllegalArgumentException, DuplicateInstanceException {
        Producto savedProducto = productoService.addProducto(producto);
        productoService.darLike(savedProducto.getId(), usuario.getId());
        
        productoService.quitarLike(savedProducto.getId(), usuario.getId());
        
        Optional<ProductoLike> productoLike = productoLikeDao.findByProductoIdAndUsuarioId(savedProducto.getId(), usuario.getId());
        
        assertFalse(productoLike.isPresent());
    }


    @Test
    void testActualizarTallas() throws InstanceNotFoundException, IllegalArgumentException, DuplicateInstanceException {
        Producto savedProducto = productoService.addProducto(producto);
        ProductoTalla talla = new ProductoTalla();
        talla.setProducto(savedProducto);
        talla.setTalla(ProductoTalla.TallaType.M);
        talla.setStock(10);
        
        List<ProductoTalla> tallas = productoService.actualizarTallas(savedProducto.getId(), List.of(talla));
        
        assertNotNull(tallas);
        assertEquals(1, tallas.size());
    }


    @Test
    void testEliminarProductoDeMarcaUnauthorized() throws InstanceNotFoundException, IllegalArgumentException, DuplicateInstanceException {
        Producto savedProducto = productoService.addProducto(producto);
        
        Usuario otroUsuario = new Usuario();
        otroUsuario.setId(2L);
        
        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
            productoService.eliminarProductoDeMarca(marca.getId(), savedProducto.getId(), otroUsuario.getId());
        });
        
        assertEquals("El usuario no tiene permisos para eliminar este producto", exception.getMessage());
    }

    @Test
void testAnadirComentario() throws Exception {
    Producto savedProducto = productoService.addProducto(producto);
    Comentario comentario = productoService.anadirComentario(savedProducto.getId(), usuario.getId(), "Muy buen producto");

    assertNotNull(comentario);
    assertEquals("Muy buen producto", comentario.getComentario());
    assertEquals(usuario.getId(), comentario.getUsuario().getId());
}

@Test
void testEditarComentario() throws Exception {
    Producto savedProducto = productoService.addProducto(producto);
    Comentario comentario = productoService.anadirComentario(savedProducto.getId(), usuario.getId(), "Comentario inicial");

    Comentario actualizado = productoService.editarComentario(comentario.getId(), usuario.getId(), "Comentario editado");

    assertEquals("Comentario editado", actualizado.getComentario());
}

@Test
void testEliminarComentario() throws Exception {
    Producto savedProducto = productoService.addProducto(producto);
    Comentario comentario = productoService.anadirComentario(savedProducto.getId(), usuario.getId(), "Comentario a eliminar");

    productoService.eliminarComentario(comentario.getId(), usuario.getId());

    assertThrows(InstanceNotFoundException.class, () -> productoService.findComentario(comentario.getId()));
}

@Test
void testFindComentario() throws Exception {
    Producto savedProducto = productoService.addProducto(producto);
    Comentario comentario = productoService.anadirComentario(savedProducto.getId(), usuario.getId(), "Comentario visible");

    Comentario encontrado = productoService.findComentario(comentario.getId());
    assertEquals(comentario.getId(), encontrado.getId());
}


@Test
void testFindProductosByFilters() throws Exception {
    Producto p1 = new Producto();
    p1.setNombre("Camiseta Negra");
    p1.setDescripcion("Básica");
    p1.setPrecio(15.0);
    p1.setCategory(Producto.CategoryType.CAMISETA);
    p1.setEstado(Producto.EstadoType.EN_VENTA);
    p1.setMarca(marca);
    productoService.addProducto(p1);

    Producto p2 = new Producto();
    p2.setNombre("Pantalón Azul");
    p2.setDescripcion("Vaquero");
    p2.setPrecio(30.0);
    p2.setCategory(Producto.CategoryType.PANTALON);
    p2.setEstado(Producto.EstadoType.EN_VENTA);
    p2.setMarca(marca);
    productoService.addProducto(p2);

    PageRequest pageable = org.springframework.data.domain.PageRequest.of(0, 10);
    Page<Producto> result = productoService.findProductosByFilters("Camiseta", Producto.CategoryType.CAMISETA, 10.0, 20.0, pageable);

    assertEquals(1, result.getTotalElements());
    assertEquals("Camiseta Negra", result.getContent().get(0).getNombre());
}

@Test
void testFindProductosByTalla() throws Exception {
    Producto pr1 = productoService.addProducto(producto);

    ProductoTalla tallaXL = new ProductoTalla();
    tallaXL.setProducto(pr1);
    tallaXL.setTalla(ProductoTalla.TallaType.XL);
    tallaXL.setStock(10);

    productoService.actualizarTallas(pr1.getId(), List.of(tallaXL));

    PageRequest pageable = org.springframework.data.domain.PageRequest.of(0, 10);
    Page<Producto> result = productoService.findProductosByTalla(ProductoTalla.TallaType.M, pageable);

    assertFalse(result.isEmpty());
    assertEquals(1, result.getTotalElements());
 }


 @Test
void testEliminarProducto() throws Exception {
    Producto savedProducto = productoService.addProducto(producto);
    productoService.eliminarProducto(savedProducto.getId());
    assertThrows(InstanceNotFoundException.class, () -> productoService.findProducto(savedProducto.getId()));
}

@Test
void testFindBannedProducts() throws Exception {
    producto.setEstado(Producto.EstadoType.BANNED);
    Producto p = productoService.addProducto(producto);
    List<Producto> banned = productoService.findBannedProducts();
    assertTrue(banned.stream().anyMatch(prod -> prod.getId().equals(p.getId())));
}

}
