package com.urbanfit.urbanfit.rest.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.services.CarritoService;
import com.urbanfit.urbanfit.model.services.ProductoService;
import com.urbanfit.urbanfit.rest.dtos.CarritoConversor;
import com.urbanfit.urbanfit.rest.dtos.CarritoDto;

/**
 * API del carrito de compra. Los errores (404, 400) los traduce {@code CommonControllerAdvice}.
 */
@RestController
@RequestMapping("/api/carritos")
public class CarritoController {

    @Autowired
    private CarritoService carritoService;

    @Autowired
    private ProductoService productoService;

    @PostMapping("/add")
    public CarritoDto addProductoCarrito(@RequestParam Long usuarioId, @RequestParam Long productoTallaId,
            @RequestParam int cantidad) throws InstanceNotFoundException {

        return CarritoConversor.toDto(carritoService.addProductoCarrito(usuarioId, productoTallaId, cantidad),
                productoService);

    }

    @GetMapping("/{usuarioId}")
    public CarritoDto verCarrito(@PathVariable Long usuarioId) throws InstanceNotFoundException {

        return CarritoConversor.toDto(carritoService.verCarrito(usuarioId), productoService);

    }

    @DeleteMapping("/eliminar/{lineaCarritoId}")
    public Long eliminarLineaCarrito(@RequestParam Long usuarioId, @PathVariable Long lineaCarritoId)
            throws InstanceNotFoundException {

        carritoService.eliminarLinea(usuarioId, lineaCarritoId);
        return lineaCarritoId;

    }

    @PutMapping("/actualizar/{lineaCarritoId}")
    public CarritoDto actualizarCantidadCarrito(@RequestParam Long usuarioId, @PathVariable Long lineaCarritoId,
            @RequestParam int nuevaCantidad) throws InstanceNotFoundException {

        return CarritoConversor.toDto(carritoService.actualizarCantidad(usuarioId, lineaCarritoId, nuevaCantidad),
                productoService);

    }

}
