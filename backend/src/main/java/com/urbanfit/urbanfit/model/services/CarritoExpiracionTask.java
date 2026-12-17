package com.urbanfit.urbanfit.model.services;

import java.util.Date;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/**
 * Tarea periódica que libera las reservas de stock de los carritos no completados a tiempo.
 */
@Component
public class CarritoExpiracionTask {

    private static final Logger logger = LoggerFactory.getLogger(CarritoExpiracionTask.class);

    private final CarritoService carritoService;

    public CarritoExpiracionTask(CarritoService carritoService) {
        this.carritoService = carritoService;
    }

    @Scheduled(fixedDelayString = "PT1M")
    public void eliminarLineasCaducadas() {
        int eliminadas = carritoService.eliminarLineasCaducadas(new Date());
        if (eliminadas > 0) {
            logger.info("Liberadas {} líneas de carrito caducadas", eliminadas);
        }
    }

}
