package com.urbanfit.urbanfit.model.services;

import java.util.List;
import java.util.Optional;

import com.urbanfit.urbanfit.model.services.exceptions.IncorrectLoginException;
import com.urbanfit.urbanfit.model.services.exceptions.IncorrectPasswordException;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.urbanfit.urbanfit.model.common.exceptions.DuplicateInstanceException;
import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.entities.Notificacion;
import com.urbanfit.urbanfit.model.entities.NotificacionDao;
import com.urbanfit.urbanfit.model.entities.Producto;
import com.urbanfit.urbanfit.model.entities.ProductoDao;
import com.urbanfit.urbanfit.model.entities.Usuario;
import com.urbanfit.urbanfit.model.entities.UsuarioDao;

@Service
@Transactional
public class UsuarioServiceImpl implements UsuarioService {
	
	@Autowired
	private PermissionChecker permissionChecker;
	
	@Autowired
	private BCryptPasswordEncoder passwordEncoder;
	
	@Autowired
	private UsuarioDao userDao;

	@Autowired
	private ProductoDao productoDao;

	@Autowired
	private NotificacionDao notificacionDao;


	@PersistenceContext
	private EntityManager entityManager;



	
	@Override
	public void signUp(Usuario user) throws DuplicateInstanceException {
		
		if (userDao.existsByUserName(user.getUserName())) {
			throw new DuplicateInstanceException("project.entities.user", user.getUserName());
		}


		if (userDao.existsByEmail(user.getEmail())) {
			throw new DuplicateInstanceException("project.entities.user", user.getEmail());
		}
			
		user.setPassword(passwordEncoder.encode(user.getPassword()));
		user.setRole(Usuario.RoleType.COMPRADOR);
		
		userDao.save(user);
		
	}

	@Override
	@Transactional(readOnly=true)
	public Usuario login(String userName, String password) throws IncorrectLoginException {
		
		Optional<Usuario> user = userDao.findByUserName(userName);
		
		if (!user.isPresent()) {
			throw new IncorrectLoginException(userName, password);
		}
		
		if (!passwordEncoder.matches(password, user.get().getPassword())) {
			throw new IncorrectLoginException(userName, password);
		}
		
		return user.get();
		
	}
	
	@Override
	@Transactional(readOnly=true)
	public Usuario loginFromId(Long id) throws InstanceNotFoundException {
		return permissionChecker.checkUser(id);
	}

	@Override
	public Usuario updateProfile(Long id, String firstName, String lastName, String email) throws InstanceNotFoundException {
		
		Usuario user = permissionChecker.checkUser(id);
		
		user.setFirstName(firstName);
		user.setLastName(lastName);
		user.setEmail(email);
		
		return user;

	}

	@Override
	public void changePassword(Long id, String oldPassword, String newPassword)
		throws InstanceNotFoundException, IncorrectPasswordException {
		
		Usuario user = permissionChecker.checkUser(id);
		
		if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
			throw new IncorrectPasswordException();
		} else {
			user.setPassword(passwordEncoder.encode(newPassword));
		}
		
	}

	public Usuario findUsuario(Long id) throws InstanceNotFoundException {
		return userDao.findById(id).orElseThrow(() -> new InstanceNotFoundException("Usuario", id));
	}



	@Override
	@Transactional
	public void deleteUser(Long userId, Long adminId) throws InstanceNotFoundException {
	
		Usuario admin = userDao.findById(adminId)
			.orElseThrow(() -> new InstanceNotFoundException("Usuario", adminId));
	
		if (!admin.getRole().equals(Usuario.RoleType.ADMIN)) {
			throw new IllegalStateException("El usuario no tiene permisos para eliminar este usuario");
		}
	
		Usuario user = userDao.findById(userId)
			.orElseThrow(() -> new InstanceNotFoundException("Usuario", userId));
	
		if (user.getNotificaciones() != null && !user.getNotificaciones().isEmpty()) {
			user.getNotificaciones().clear();
			userDao.save(user);
			entityManager.flush();
		}
	
		userDao.delete(user);
	}
	
	



	@Override
	@Transactional(readOnly = true)
	public List<Usuario> listUsers() {
		return userDao.findAll();
	}


	@Transactional
    public Notificacion banearProducto(Long productoId, String motivo, Long adminId) {

		Optional<Producto> optionalProducto = productoDao.findById(productoId);
        if (optionalProducto.isEmpty()) {
            throw new RuntimeException("Producto no encontrado");
        }
        Producto producto = optionalProducto.get();

        Optional<Usuario> optionalAdmin = userDao.findById(adminId);
        if (optionalAdmin.isEmpty() || optionalAdmin.get().getRole() != Usuario.RoleType.ADMIN) {
            throw new RuntimeException("Solo un administrador puede banear productos");
        }
        producto.setEstado(Producto.EstadoType.BANNED);
        productoDao.save(producto);

        Notificacion notificacion = new Notificacion();


            notificacion.setUsuario(producto.getMarca().getUsuario());
        	notificacion.setProducto(producto);
			notificacion.setMensaje(
					"Tu producto '" + producto.getNombre() + "' ha sido baneado debido a que " + motivo + ".\n\n" +
					"Por favor, revísalo antes de que sea eliminado permanentemente."
				);
				
						notificacion.setLeido(false);
			notificacion.setFechaCreacion(
					java.time.LocalDateTime.now()
        				);
        notificacionDao.save(notificacion);
		return notificacion;
    }



	@Override
	public void desbanearProducto(Long productoId) throws InstanceNotFoundException {
		Producto producto = productoDao.findById(productoId)
				.orElseThrow(() -> new InstanceNotFoundException("Producto no encontrado", productoId));
	
		if (producto.getEstado() != Producto.EstadoType.BANNED) {
			throw new IllegalStateException("El producto no está baneado.");
		}
	
		producto.setEstado(Producto.EstadoType.EN_VENTA);
		productoDao.save(producto);
	}
	


	@Override
	@Transactional
	public List<Notificacion> obtenerNotificacionesMarcadas(Long usuarioId) {
		List<Notificacion> notificaciones = notificacionDao.findByUsuarioId(usuarioId);
	
		for (Notificacion notificacion : notificaciones) {
			if (!notificacion.isLeido()) {
				notificacion.setLeido(true);
			}
		}
	
		notificaciones.sort((n1, n2) -> n2.getFechaCreacion().compareTo(n1.getFechaCreacion()));
	
		notificacionDao.saveAll(notificaciones);
		
		return notificaciones;
	}
	


	@Override
    @Transactional
    public List<Notificacion> obtenerNotificaciones(Long usuarioId) {
        List<Notificacion> notificaciones = notificacionDao.findByUsuarioId(usuarioId);
        return notificaciones;
    }


	public int getUnreadNotificationsCount(Long userId) {

		List<Notificacion> notificaciones = notificacionDao.findByUsuarioId(userId);
	
		long unreadCount = notificaciones.stream()
										 .filter(notificacion -> !notificacion.isLeido()) 
										 .count();
	
		return (int) unreadCount;
	}
	
}


