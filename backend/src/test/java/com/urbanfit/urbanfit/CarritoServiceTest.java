package com.urbanfit.urbanfit;

import java.util.Date;

import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.entities.*;
import com.urbanfit.urbanfit.model.services.CarritoService;
import com.urbanfit.urbanfit.model.services.UsuarioService;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import static org.junit.jupiter.api.Assertions.*;


@SpringBootTest
@ActiveProfiles("test")
@Transactional
public class CarritoServiceTest {

    @Autowired
    private CarritoService carritoService;

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private ProductoTallaDao productoTallaDao;

    @Autowired
    private ProductoDao productoDao;

    @Autowired
    private MarcaDao marcaDao;

    @Autowired
    private LineaCarritoDao lineaCarritoDao;



    private Usuario usuario;
    private ProductoTalla productoTalla;

    @BeforeEach
    void setUp() throws Exception {
        usuario = new Usuario("user", "password", "first", "last", "user@test.com");
        usuarioService.signUp(usuario);

        Marca marca = new Marca();
        marca.setNombre("Marca Test");
        marca.setDescripcion("Descripción");
        Usuario otro = new Usuario("otro", "pass", "o", "t", "otro@t.com");
        usuarioService.signUp(otro);
        marca.setUsuario(otro);
        marcaDao.save(marca);

        Producto producto = new Producto();
        producto.setNombre("Producto Test");
        producto.setDescripcion("Descripción");
        producto.setPrecio(20.0);
        producto.setCategory(Producto.CategoryType.CAMISETA);
        producto.setEstado(Producto.EstadoType.EN_VENTA);
        producto.setMarca(marca);
        productoDao.save(producto);

        productoTalla = new ProductoTalla();
        productoTalla.setProducto(producto);
        productoTalla.setTalla(ProductoTalla.TallaType.M);
        productoTalla.setStock(10);
        productoTallaDao.save(productoTalla);
    }

    @Test
    void testAddProductoCarrito_Success() throws Exception {
        Carrito carrito = carritoService.addProductoCarrito(usuario.getId(), productoTalla.getId(), 2);
    
        assertNotNull(carrito);
        assertEquals(usuario.getId(), carrito.getUsuario().getId());
    }
    

    @Test
    void testAddProductoCarrito_StockInsuficiente() {
        assertThrows(IllegalArgumentException.class, () -> {
            carritoService.addProductoCarrito(usuario.getId(), productoTalla.getId(), 999);
        });
    }

    @Test
    void testVerCarrito_Success() throws Exception {
        carritoService.addProductoCarrito(usuario.getId(), productoTalla.getId(), 1);
        Carrito carrito = carritoService.verCarrito(usuario.getId());
        assertNotNull(carrito);
        assertEquals(usuario.getId(), carrito.getUsuario().getId());
    }

    @Test
    void testAddProductoCarrito_ReservaStock() throws Exception {
        carritoService.addProductoCarrito(usuario.getId(), productoTalla.getId(), 3);

        assertEquals(7, productoTalla.getStock());
    }

    @Test
    void testAddProductoCarrito_CantidadNoValida() {
        assertThrows(IllegalArgumentException.class,
            () -> carritoService.addProductoCarrito(usuario.getId(), productoTalla.getId(), 0));
    }

    @Test
    void testActualizarCantidad_AjustaStock() throws Exception {
        LineaCarrito linea = addYObtenerLinea(2);

        carritoService.actualizarCantidad(usuario.getId(), linea.getId(), 5);
        assertEquals(5, linea.getQuantity());
        assertEquals(5, productoTalla.getStock());

        carritoService.actualizarCantidad(usuario.getId(), linea.getId(), 1);
        assertEquals(9, productoTalla.getStock());
    }

    @Test
    void testActualizarCantidad_StockInsuficiente() throws Exception {
        LineaCarrito linea = addYObtenerLinea(2);

        assertThrows(IllegalArgumentException.class,
            () -> carritoService.actualizarCantidad(usuario.getId(), linea.getId(), 11));
        assertEquals(8, productoTalla.getStock());
    }

    @Test
    void testEliminarLinea_DevuelveStock() throws Exception {
        LineaCarrito linea = addYObtenerLinea(4);

        carritoService.eliminarLinea(usuario.getId(), linea.getId());

        assertEquals(10, productoTalla.getStock());
        assertTrue(lineaCarritoDao.findById(linea.getId()).isEmpty());
    }

    @Test
    void testEliminarLinea_DeOtroUsuario() throws Exception {
        LineaCarrito linea = addYObtenerLinea(1);
        Usuario intruso = new Usuario("intruso", "password", "i", "n", "intruso@test.com");
        usuarioService.signUp(intruso);
        carritoService.verCarrito(intruso.getId());

        assertThrows(InstanceNotFoundException.class,
            () -> carritoService.eliminarLinea(intruso.getId(), linea.getId()));
    }

    @Test
    void testEliminarLineasCaducadas() throws Exception {
        LineaCarrito linea = addYObtenerLinea(4);
        Date despuesDeCaducar = new Date(linea.getFechaExpiracion().getTime() + 1);

        assertEquals(0, carritoService.eliminarLineasCaducadas(new Date()));
        assertEquals(1, carritoService.eliminarLineasCaducadas(despuesDeCaducar));

        assertEquals(10, productoTalla.getStock());
        assertTrue(lineaCarritoDao.findById(linea.getId()).isEmpty());
    }

    private LineaCarrito addYObtenerLinea(int cantidad) throws Exception {
        Carrito carrito = carritoService.addProductoCarrito(usuario.getId(), productoTalla.getId(), cantidad);
        return lineaCarritoDao.findByCarritoIdAndProductoTallaId(carrito.getId(), productoTalla.getId()).orElseThrow();
    }
}