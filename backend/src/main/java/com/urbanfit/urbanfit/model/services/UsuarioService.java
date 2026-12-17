package com.urbanfit.urbanfit.model.services;

import com.urbanfit.urbanfit.model.common.exceptions.DuplicateInstanceException;
import com.urbanfit.urbanfit.model.services.exceptions.IncorrectLoginException;
import com.urbanfit.urbanfit.model.services.exceptions.IncorrectPasswordException;
import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.entities.Notificacion;
import com.urbanfit.urbanfit.model.entities.Usuario;

import java.util.List;

public interface UsuarioService {
	
	void signUp(Usuario user) throws DuplicateInstanceException;
	
	Usuario login(String userName, String password) throws IncorrectLoginException;
	
	Usuario loginFromId(Long id) throws InstanceNotFoundException;
	
	Usuario updateProfile(Long id, String firstName, String lastName, String email) throws InstanceNotFoundException;
	
	void changePassword(Long id, String oldPassword, String newPassword) throws InstanceNotFoundException, IncorrectPasswordException;

	Usuario findUsuario(Long id) throws InstanceNotFoundException;

	void deleteUser(Long userId, Long adminId) throws InstanceNotFoundException;

	List<Usuario> listUsers();

	Notificacion banearProducto(Long productoId, String motivo, Long adminId);

	void desbanearProducto(Long productoId) throws InstanceNotFoundException;


	List<Notificacion> obtenerNotificacionesMarcadas(Long usuarioId);

	List<Notificacion> obtenerNotificaciones(Long usuarioId);

	int getUnreadNotificationsCount(Long userId);

}