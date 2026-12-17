package com.urbanfit.urbanfit.model.utils;

import java.io.IOException;
import java.io.InputStream;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import com.urbanfit.urbanfit.model.entities.MarcaDao;
import com.urbanfit.urbanfit.model.entities.MarcaImagen;
import com.urbanfit.urbanfit.model.entities.MarcaImagenDao;
import com.urbanfit.urbanfit.model.entities.ProductoDao;
import com.urbanfit.urbanfit.model.entities.ProductoImagen;
import com.urbanfit.urbanfit.model.entities.ProductoImagenDao;

import jakarta.annotation.PostConstruct;

/**
 * Carga las imágenes de ejemplo (resources/imagenes) para los datos de data.sql.
 * La imagen de la entidad con id N es el fichero N.jpg de su carpeta.
 */
@Component
public class DataInitializer {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);
    private static final String CARPETA_PRODUCTOS = "imagenes/producto/";
    private static final String CARPETA_MARCAS = "imagenes/marca/";
    private static final String TIPO_IMAGEN = "image/jpg";

    private final ProductoDao productoDao;
    private final ProductoImagenDao productoImagenDao;
    private final MarcaDao marcaDao;
    private final MarcaImagenDao marcaImagenDao;

    public DataInitializer(ProductoDao productoDao, ProductoImagenDao productoImagenDao,
            MarcaDao marcaDao, MarcaImagenDao marcaImagenDao) {
        this.productoDao = productoDao;
        this.productoImagenDao = productoImagenDao;
        this.marcaDao = marcaDao;
        this.marcaImagenDao = marcaImagenDao;
    }

    @PostConstruct
    public void init() {
        productoDao.findAll().forEach(producto -> {
            String nombre = producto.getId() + ".jpg";
            byte[] bytes = leerImagen(CARPETA_PRODUCTOS + nombre);
            if (bytes != null) {
                productoImagenDao.save(new ProductoImagen(nombre, TIPO_IMAGEN, bytes, producto));
            }
        });

        marcaDao.findAll().forEach(marca -> {
            String nombre = marca.getId() + ".jpg";
            byte[] bytes = leerImagen(CARPETA_MARCAS + nombre);
            if (bytes != null) {
                marcaImagenDao.save(new MarcaImagen(nombre, TIPO_IMAGEN, bytes, marca));
            }
        });
    }

    private byte[] leerImagen(String ruta) {
        try (InputStream in = getClass().getClassLoader().getResourceAsStream(ruta)) {
            if (in == null) {
                log.warn("Imagen de ejemplo no encontrada: {}", ruta);
                return null;
            }
            return in.readAllBytes();
        } catch (IOException e) {
            log.error("Error al leer la imagen de ejemplo {}", ruta, e);
            return null;
        }
    }
}
