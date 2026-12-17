package com.urbanfit.urbanfit.model.services;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import com.urbanfit.urbanfit.model.entities.Image;
import com.urbanfit.urbanfit.model.entities.Marca;
import com.urbanfit.urbanfit.model.entities.MarcaImagen;
import com.urbanfit.urbanfit.model.entities.Usuario;
import com.urbanfit.urbanfit.model.common.exceptions.DuplicateInstanceException;
import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.entities.MarcaDao;
import com.urbanfit.urbanfit.model.entities.UsuarioDao;
import com.urbanfit.urbanfit.model.entities.MarcaImagenDao;


@Service
@Transactional
public class MarcaServiceImpl implements MarcaService {
    
    @Autowired
    private MarcaDao marcaDao;

    @Autowired
    private UsuarioDao usuarioDao;

    @Autowired
    private MarcaImagenDao marcaImagenDao;


    @Override
    public Marca crearMarca(Marca marca) throws InstanceNotFoundException, DuplicateInstanceException {
        if (marca.getUsuario() == null || marca.getNombre() == null || marca.getDescripcion() == null) {
            throw new IllegalArgumentException("No puede recibir elementos nulos");
        }
    
        Usuario usuario = usuarioDao.findById(marca.getUsuario().getId())
                .orElseThrow(() -> new InstanceNotFoundException("Usuario", marca.getUsuario().getId()));
    
        if (!usuario.getRole().equals(Usuario.RoleType.COMPRADOR)) {
            throw new IllegalArgumentException("Solo los compradores pueden crear una marca");
        }
    
        if (usuario.getMarca() != null) {
            throw new DuplicateInstanceException("Marca", usuario.getId());
        }
    
        usuario.setRole(Usuario.RoleType.VENDEDOR);
        usuario.setMarca(marca);
    
        usuarioDao.save(usuario);
        return marcaDao.save(marca);
    }
    

    @Override
    public Marca editarMarca(Long marcaId, Long userId, String nombre, String descripcion, MultipartFile file) 
            throws InstanceNotFoundException, IllegalArgumentException, IOException {
    
        Marca marca = marcaDao.findById(marcaId)
                .orElseThrow(() -> new InstanceNotFoundException("Marca", marcaId));
    
        if (!marca.getUsuario().getId().equals(userId)) {
            throw new IllegalArgumentException("El usuario no tiene permiso para editar esta marca");
        }
    
        if (nombre != null && !nombre.trim().isEmpty()) {
            marca.setNombre(nombre);
        }
    
        if (descripcion != null && !descripcion.trim().isEmpty()) {
            marca.setDescripcion(descripcion);
        }
    
        // Si se proporciona un nuevo archivo, reemplazar la imagen existente
        if (file != null && !file.isEmpty()) {
            String path = StringUtils.cleanPath(file.getOriginalFilename());
            String type = file.getContentType();
            byte[] img = file.getBytes();
    
            // Eliminar la imagen anterior si existe
            if (marcaImagenDao.existsByMarcaId(marcaId)) {
                MarcaImagen delImg = marcaImagenDao.findByMarcaId(marcaId);
                marcaImagenDao.delete(delImg);
            }
    
            // Guardar la nueva imagen
            MarcaImagen newImg = new MarcaImagen(path, type, img, marca);
            marcaImagenDao.save(newImg);
        }
    
        return marcaDao.save(marca);
    }
    




    @Override
    public Image uploadMarcaImagen(Long marcaId, MultipartFile file) throws IOException {
        String path = StringUtils.cleanPath(file.getOriginalFilename());
		String type = StringUtils.cleanPath(file.getContentType());
		Marca team = marcaDao.findById(marcaId).orElseThrow();

		byte[] img = file.getBytes();
		MarcaImagen newImg = new MarcaImagen(path, type, img, team);

		if (marcaImagenDao.existsByMarcaId(marcaId)) {
			MarcaImagen delImg = marcaImagenDao.findByMarcaId(marcaId);
			marcaImagenDao.delete(delImg);
		}

		marcaImagenDao.save(newImg);

		return newImg;

    }

    @Override
    public MarcaImagen getMarcaImagen(Long marcaId) throws InstanceNotFoundException {
        MarcaImagen marcaImagen = marcaImagenDao.findByMarcaId(marcaId);

		if (marcaImagen == null) {
			throw new InstanceNotFoundException("marcaId", marcaId);
		}
		return marcaImagen;
    }

    @Override
    public Marca findMarca(Long marcaId) throws InstanceNotFoundException {
        return marcaDao.findById(marcaId).orElseThrow(() -> new InstanceNotFoundException("project.entities.marca", marcaId));

    }


    public Marca findMarcaByUser(Long userId) throws InstanceNotFoundException{

        return marcaDao.findByUsuarioId(userId).orElseThrow(() -> new InstanceNotFoundException("project.entities.marca", userId));
    }

    
}
