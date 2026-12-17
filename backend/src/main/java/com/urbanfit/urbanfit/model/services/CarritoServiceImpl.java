package com.urbanfit.urbanfit.model.services;

import java.time.Duration;
import java.util.Date;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.entities.Carrito;
import com.urbanfit.urbanfit.model.entities.CarritoDao;
import com.urbanfit.urbanfit.model.entities.LineaCarrito;
import com.urbanfit.urbanfit.model.entities.LineaCarritoDao;
import com.urbanfit.urbanfit.model.entities.ProductoTalla;
import com.urbanfit.urbanfit.model.entities.ProductoTallaDao;
import com.urbanfit.urbanfit.model.entities.Usuario;
import com.urbanfit.urbanfit.model.entities.UsuarioDao;

/**
 * Gestión del carrito de compra.
 *
 * <p>El stock se reserva al añadir un producto al carrito y se devuelve al eliminar la línea,
 * al reducir su cantidad o cuando la línea caduca ({@link #TIEMPO_RESERVA} sin completar la compra).</p>
 */
@Service
@Transactional
public class CarritoServiceImpl implements CarritoService {

    static final Duration TIEMPO_RESERVA = Duration.ofMinutes(30);

    @Autowired
    private UsuarioDao usuarioDao;

    @Autowired
    private ProductoTallaDao productoTallaDao;

    @Autowired
    private CarritoDao carritoDao;

    @Autowired
    private LineaCarritoDao lineaCarritoDao;

    @Override
    public Carrito addProductoCarrito(Long usuarioId, Long productoTallaId, int cantidad)
            throws InstanceNotFoundException {

        if (cantidad < 1) {
            throw new IllegalArgumentException("La cantidad debe ser al menos 1.");
        }

        Usuario usuario = findUsuario(usuarioId);

        ProductoTalla productoTalla = productoTallaDao.findById(productoTallaId)
                .orElseThrow(() -> new InstanceNotFoundException("ProductoTalla", productoTallaId));

        if (productoTalla.getProducto().getMarca().equals(usuario.getMarca())) {
            throw new IllegalArgumentException("No puedes añadir productos de tu propia marca.");
        }

        reservarStock(productoTalla, cantidad);

        Carrito carrito = findOrCreateCarrito(usuario);

        LineaCarrito lineaCarrito = lineaCarritoDao
                .findByCarritoIdAndProductoTallaId(carrito.getId(), productoTalla.getId())
                .orElseGet(LineaCarrito::new);

        lineaCarrito.setCarrito(carrito);
        lineaCarrito.setProductoTalla(productoTalla);
        lineaCarrito.setQuantity(lineaCarrito.getQuantity() + cantidad);
        lineaCarrito.setPrice(productoTalla.getProducto().getPrecio());
        lineaCarrito.setFechaExpiracion(new Date(System.currentTimeMillis() + TIEMPO_RESERVA.toMillis()));

        lineaCarritoDao.save(lineaCarrito);

        return carrito;
    }

    @Override
    public Carrito verCarrito(Long usuarioId) throws InstanceNotFoundException {
        Usuario usuario = findUsuario(usuarioId);
        return carritoDao.findByUsuarioId(usuarioId).orElseGet(() -> nuevoCarrito(usuario));
    }

    @Override
    public void eliminarLinea(Long usuarioId, Long lineaCarritoId) throws InstanceNotFoundException {

        LineaCarrito lineaCarrito = findLineaDelUsuario(usuarioId, lineaCarritoId);

        liberarStock(lineaCarrito.getProductoTalla(), lineaCarrito.getQuantity());
        quitarLinea(lineaCarrito);

    }

    @Override
    public Carrito actualizarCantidad(Long usuarioId, Long lineaCarritoId, int nuevaCantidad)
            throws InstanceNotFoundException {

        if (nuevaCantidad < 1) {
            throw new IllegalArgumentException("La cantidad no puede ser menor a 1.");
        }

        LineaCarrito lineaCarrito = findLineaDelUsuario(usuarioId, lineaCarritoId);
        ProductoTalla productoTalla = lineaCarrito.getProductoTalla();
        int diferencia = nuevaCantidad - lineaCarrito.getQuantity();

        if (diferencia > 0) {
            reservarStock(productoTalla, diferencia);
        } else if (diferencia < 0) {
            liberarStock(productoTalla, -diferencia);
        }

        lineaCarrito.setQuantity(nuevaCantidad);

        return lineaCarrito.getCarrito();
    }

    @Override
    public int eliminarLineasCaducadas(Date fecha) {

        List<LineaCarrito> caducadas = lineaCarritoDao.findByFechaExpiracionBefore(fecha);

        for (LineaCarrito linea : caducadas) {
            liberarStock(linea.getProductoTalla(), linea.getQuantity());
            quitarLinea(linea);
        }

        return caducadas.size();
    }

    private Usuario findUsuario(Long usuarioId) throws InstanceNotFoundException {
        return usuarioDao.findById(usuarioId)
                .orElseThrow(() -> new InstanceNotFoundException("Usuario", usuarioId));
    }

    private Carrito findOrCreateCarrito(Usuario usuario) {
        return carritoDao.findByUsuarioId(usuario.getId()).orElseGet(() -> nuevoCarrito(usuario));
    }

    private Carrito nuevoCarrito(Usuario usuario) {
        Carrito carrito = new Carrito();
        carrito.setUsuario(usuario);
        return carritoDao.save(carrito);
    }

    private LineaCarrito findLineaDelUsuario(Long usuarioId, Long lineaCarritoId)
            throws InstanceNotFoundException {

        Carrito carrito = carritoDao.findByUsuarioId(usuarioId)
                .orElseThrow(() -> new InstanceNotFoundException("Carrito", usuarioId));

        LineaCarrito lineaCarrito = lineaCarritoDao.findById(lineaCarritoId)
                .orElseThrow(() -> new InstanceNotFoundException("LineaCarrito", lineaCarritoId));

        if (!lineaCarrito.getCarrito().getId().equals(carrito.getId())) {
            throw new InstanceNotFoundException("LineaCarrito", lineaCarritoId);
        }

        return lineaCarrito;
    }

    /** Elimina la línea a través de la colección del carrito (orphanRemoval) para que Hibernate no la vuelva a persistir. */
    private void quitarLinea(LineaCarrito lineaCarrito) {
        Carrito carrito = lineaCarrito.getCarrito();
        if (carrito.getLineasCarrito() != null && carrito.getLineasCarrito().remove(lineaCarrito)) {
            return;
        }
        lineaCarritoDao.delete(lineaCarrito);
    }

    private void reservarStock(ProductoTalla productoTalla, int cantidad) {
        if (productoTalla.getStock() < cantidad) {
            throw new IllegalArgumentException("No hay suficiente stock para la cantidad solicitada.");
        }
        productoTalla.setStock(productoTalla.getStock() - cantidad);
    }

    private void liberarStock(ProductoTalla productoTalla, int cantidad) {
        productoTalla.setStock(productoTalla.getStock() + cantidad);
    }

}
