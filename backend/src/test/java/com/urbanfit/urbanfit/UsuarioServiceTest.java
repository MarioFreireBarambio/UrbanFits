package com.urbanfit.urbanfit;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import com.urbanfit.urbanfit.model.common.exceptions.DuplicateInstanceException;
import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.entities.Notificacion;
import com.urbanfit.urbanfit.model.entities.Usuario;
import com.urbanfit.urbanfit.model.services.exceptions.IncorrectLoginException;
import com.urbanfit.urbanfit.model.services.exceptions.IncorrectPasswordException;
import com.urbanfit.urbanfit.model.services.ProductoService;
import com.urbanfit.urbanfit.model.services.UsuarioService;

import static org.junit.jupiter.api.Assertions.*;

import java.util.List;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
public class UsuarioServiceTest {
	
	private final Long NON_EXISTENT_ID = Long.valueOf(-1);
	
	@Autowired
	private UsuarioService userService;
	
	@Autowired
	private ProductoService productoService;

	private Usuario createUser(String userName) {
		return new Usuario(userName, "password", "firstName", "lastName", userName + "@" + userName + ".com");
	}
	
	@Test
	void testSignUpAndLoginFromId() throws DuplicateInstanceException, InstanceNotFoundException {
		
		Usuario user = createUser("user");
		
		userService.signUp(user);
		
		Usuario loggedInUser = userService.loginFromId(user.getId());
		
		assertEquals(user, loggedInUser);
		assertEquals(Usuario.RoleType.COMPRADOR, user.getRole());
		
	}
	
	@Test
	void testSignUpDuplicatedUserName() throws DuplicateInstanceException {
		
		Usuario user = createUser("user");
		
		userService.signUp(user);
		assertThrows(DuplicateInstanceException.class, () -> userService.signUp(user));
		
	}
	
	@Test
	void testLoginFromNonExistentId() {
		assertThrows(InstanceNotFoundException.class, () -> userService.loginFromId(NON_EXISTENT_ID));
	}
	
	@Test
	void testLogin() throws DuplicateInstanceException, IncorrectLoginException {
		
		Usuario user = createUser("user");
		String clearPassword = user.getPassword();
				
		userService.signUp(user);
		
		Usuario loggedInUser = userService.login(user.getUserName(), clearPassword);
		
		assertEquals(user, loggedInUser);
		
	}
	
	@Test
	void testLoginWithIncorrectPassword() throws DuplicateInstanceException {
		
		Usuario user = createUser("user");
		String clearPassword = user.getPassword();
		
		userService.signUp(user);
		assertThrows(IncorrectLoginException.class, () ->
			userService.login(user.getUserName(), 'X' + clearPassword));
		
	}
	
	@Test
	void testLoginWithNonExistentUserName() {
		assertThrows(IncorrectLoginException.class, () -> userService.login("X", "Y"));
	}
	
	@Test
	void testUpdateProfile() throws InstanceNotFoundException, DuplicateInstanceException {
		
		Usuario user = createUser("user");
		
		userService.signUp(user);
		
		user.setFirstName('X' + user.getFirstName());
		user.setLastName('X' + user.getLastName());
		user.setEmail('X' + user.getEmail());
		
		userService.updateProfile(user.getId(), 'X' + user.getFirstName(), 'X' + user.getLastName(),
			'X' + user.getEmail());
		
            Usuario updatedUser = userService.loginFromId(user.getId());
		
		assertEquals(user, updatedUser);
		
	}
	
	@Test
	void testUpdateProfileWithNonExistentId() {
		assertThrows(InstanceNotFoundException.class, () ->
			userService.updateProfile(NON_EXISTENT_ID, "X", "X", "X"));
	}
	
	@Test
	void testChangePassword() throws DuplicateInstanceException, InstanceNotFoundException,
		IncorrectPasswordException, IncorrectLoginException {
		
            Usuario user = createUser("user");
		String oldPassword = user.getPassword();
		String newPassword = 'X' + oldPassword;
		
		userService.signUp(user);
		userService.changePassword(user.getId(), oldPassword, newPassword);
		userService.login(user.getUserName(), newPassword);
		
	}
	
	@Test
	void testChangePasswordWithNonExistentId() {
		assertThrows(InstanceNotFoundException.class, () ->
			userService.changePassword(NON_EXISTENT_ID, "X", "Y"));
	}
	
	@Test
	void testChangePasswordWithIncorrectPassword() throws DuplicateInstanceException {
		
		Usuario user = createUser("user");
		String oldPassword = user.getPassword();
		String newPassword = 'X' + oldPassword;
		
		userService.signUp(user);
		assertThrows(IncorrectPasswordException.class, () ->
			userService.changePassword(user.getId(), 'Y' + oldPassword, newPassword));
		
	}


	@Test
	void testFindUsuario_Success() throws DuplicateInstanceException, InstanceNotFoundException {
		Usuario user = createUser("findUser");
		userService.signUp(user);

		Usuario found = userService.findUsuario(user.getId());
		assertEquals(user.getUserName(), found.getUserName());
	}


	@Test
	void testDeleteUser_Unauthorized() throws DuplicateInstanceException {
		Usuario user = createUser("userToDelete");
		Usuario notAdmin = createUser("notAdmin");

		userService.signUp(user);
		userService.signUp(notAdmin);

		assertThrows(IllegalStateException.class, () -> userService.deleteUser(user.getId(), notAdmin.getId()));
	}


	@Test
	void testListUsers_NotEmpty() throws DuplicateInstanceException {
		Usuario user = createUser("listUser");
		userService.signUp(user);

		List<Usuario> users = userService.listUsers();
		assertFalse(users.isEmpty());
	}



	@Test
	void testObtenerNotificaciones() throws DuplicateInstanceException {
		Usuario user = createUser("notifUser");
		userService.signUp(user);

		List<Notificacion> notificaciones = userService.obtenerNotificaciones(user.getId());
		assertNotNull(notificaciones);
	}

	@Test
	void testNotificacionesMarcadasYContador() throws DuplicateInstanceException {
		Usuario user = createUser("notifCount");
		userService.signUp(user);

		int initialCount = userService.getUnreadNotificationsCount(user.getId());

		List<Notificacion> leidas = userService.obtenerNotificacionesMarcadas(user.getId());
		assertTrue(leidas.stream().allMatch(Notificacion::isLeido));

		int finalCount = userService.getUnreadNotificationsCount(user.getId());
		assertEquals(0, finalCount);
	}


}

