package com.urbanfit.urbanfit.model.services;

import java.io.IOException;

import org.springframework.web.multipart.MultipartFile;

import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.common.exceptions.DuplicateInstanceException;
import com.urbanfit.urbanfit.model.entities.Image;
import com.urbanfit.urbanfit.model.entities.Marca;
import com.urbanfit.urbanfit.model.entities.MarcaImagen;


public interface MarcaService {
   
    public Marca crearMarca(Marca marca) throws InstanceNotFoundException, DuplicateInstanceException;

    public Marca editarMarca(Long marcaId, Long userId, String nombre, String descripcion, MultipartFile file) throws InstanceNotFoundException, IllegalArgumentException, IOException;
	
	public Image uploadMarcaImagen(Long marcaId, MultipartFile file) throws IOException;

	public MarcaImagen getMarcaImagen(Long marcaId) throws InstanceNotFoundException;

	public Marca findMarca(Long marcaId) throws InstanceNotFoundException;

	public Marca findMarcaByUser(Long userId) throws InstanceNotFoundException;

}



