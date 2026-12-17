package com.urbanfit.urbanfit.rest.controllers;

import static com.urbanfit.urbanfit.rest.dtos.UsuarioConversor.toAuthenticatedUserDto;
import static com.urbanfit.urbanfit.rest.dtos.UsuarioConversor.toUser;
import static com.urbanfit.urbanfit.rest.dtos.UsuarioConversor.toUserDto;

import java.net.URI;
import java.util.List;
import java.util.Locale;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.MessageSource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import com.urbanfit.urbanfit.model.common.exceptions.DuplicateInstanceException;
import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.entities.Notificacion;
import com.urbanfit.urbanfit.model.entities.Producto;
import com.urbanfit.urbanfit.model.entities.ProductoImagen;
import com.urbanfit.urbanfit.model.entities.Usuario;
import com.urbanfit.urbanfit.model.services.exceptions.IncorrectLoginException;
import com.urbanfit.urbanfit.model.services.exceptions.IncorrectPasswordException;
import com.urbanfit.urbanfit.model.services.exceptions.PermissionException;
import com.urbanfit.urbanfit.model.services.ProductoService;
import com.urbanfit.urbanfit.model.services.UsuarioService;
import com.urbanfit.urbanfit.rest.common.ErrorsDto;
import com.urbanfit.urbanfit.rest.common.JwtGenerator;
import com.urbanfit.urbanfit.rest.common.JwtInfo;
import com.urbanfit.urbanfit.rest.dtos.AuthenticatedUserDto;
import com.urbanfit.urbanfit.rest.dtos.ChangePasswordParamsDto;
import com.urbanfit.urbanfit.rest.dtos.LoginParamsDto;
import com.urbanfit.urbanfit.rest.dtos.NotificacionConversor;
import com.urbanfit.urbanfit.rest.dtos.NotificacionDto;
import com.urbanfit.urbanfit.rest.dtos.ProductoAndImagenDto;
import com.urbanfit.urbanfit.rest.dtos.ProductoConversor;
import com.urbanfit.urbanfit.rest.dtos.UsuarioDto;

@RestController
@RequestMapping("/api/users")
public class UsuarioController {
	
	private final static String INCORRECT_LOGIN_EXCEPTION_CODE = "project.exceptions.IncorrectLoginException";
	private final static String INCORRECT_PASSWORD_EXCEPTION_CODE = "project.exceptions.IncorrectPasswordException";
	
	@Autowired
	private MessageSource messageSource;
	
	@Autowired
	private JwtGenerator jwtGenerator;
	
	@Autowired
	private UsuarioService userService;

	@Autowired
    private ProductoService productoService;
	
	@ExceptionHandler(IncorrectLoginException.class)
	@ResponseStatus(HttpStatus.NOT_FOUND)
	@ResponseBody
	public ErrorsDto handleIncorrectLoginException(IncorrectLoginException exception, Locale locale) {
		
		String errorMessage = messageSource.getMessage(INCORRECT_LOGIN_EXCEPTION_CODE, null,
				INCORRECT_LOGIN_EXCEPTION_CODE, locale);

		return new ErrorsDto(errorMessage);
		
	}
	
	@ExceptionHandler(IncorrectPasswordException.class)
	@ResponseStatus(HttpStatus.NOT_FOUND)
	@ResponseBody
	public ErrorsDto handleIncorrectPasswordException(IncorrectPasswordException exception, Locale locale) {
		
		String errorMessage = messageSource.getMessage(INCORRECT_PASSWORD_EXCEPTION_CODE, null,
				INCORRECT_PASSWORD_EXCEPTION_CODE, locale);

		return new ErrorsDto(errorMessage);
		
	}

	@PostMapping("/signUp")
	public ResponseEntity<AuthenticatedUserDto> signUp(
		@Validated({UsuarioDto.AllValidations.class}) @RequestBody UsuarioDto userDto) throws DuplicateInstanceException {
		
			Usuario user = toUser(userDto);

		
		userService.signUp(user);
		
		URI location = ServletUriComponentsBuilder
			.fromCurrentRequest().path("/{id}")
			.buildAndExpand(user.getId()).toUri();
	
		return ResponseEntity.created(location).body(toAuthenticatedUserDto(generateServiceToken(user), user));

	}
	
	@PostMapping("/login")
	public AuthenticatedUserDto login(@Validated @RequestBody LoginParamsDto params)
		throws IncorrectLoginException {
		
		Usuario user = userService.login(params.getUserName(), params.getPassword());
			
		return toAuthenticatedUserDto(generateServiceToken(user), user);
		
	}
	
	@PostMapping("/loginFromServiceToken")
	public AuthenticatedUserDto loginFromServiceToken(@RequestAttribute Long userId, 
		@RequestAttribute String serviceToken) throws InstanceNotFoundException {
		
		Usuario user = userService.loginFromId(userId);
		
		return toAuthenticatedUserDto(serviceToken, user);
		
	}

	@PutMapping("/{id}")
	public UsuarioDto updateProfile(@RequestAttribute Long userId, @PathVariable Long id,
		@Validated({UsuarioDto.UpdateValidations.class}) @RequestBody UsuarioDto userDto) 
		throws InstanceNotFoundException, PermissionException {
				
		if (!id.equals(userId)) {
			throw new PermissionException();
		}
		
		return toUserDto(userService.updateProfile(id, userDto.getFirstName(), userDto.getLastName(),
			userDto.getEmail()));
		
	}
	
	@PostMapping("/{id}/changePassword")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	public void changePassword(@RequestAttribute Long userId, @PathVariable Long id,
		@Validated @RequestBody ChangePasswordParamsDto params)
		throws PermissionException, InstanceNotFoundException, IncorrectPasswordException {
		
		if (!id.equals(userId)) {
			throw new PermissionException();
		}
		
		userService.changePassword(id, params.getOldPassword(), params.getNewPassword());
		
	}
	
	private String generateServiceToken(Usuario user) {
		
		JwtInfo jwtInfo = new JwtInfo(user.getId(), user.getUserName(), user.getRole().toString());
		
		return jwtGenerator.generate(jwtInfo);
		
	}




	@DeleteMapping("/eliminar/{userId}")
	public ResponseEntity<Long> deleteUser(@PathVariable Long userId, @RequestParam Long adminId) 
		throws InstanceNotFoundException {
		
		userService.deleteUser(userId, adminId);
		
		return ResponseEntity.ok(userId);
	}



	@GetMapping("/usuarios")
	public List<UsuarioDto> listUsers() {
		return userService.listUsers().stream()
			.map(user -> toUserDto(user))
			.collect(Collectors.toList());
	}



	@PostMapping("/{productoId}/banear")
    public ResponseEntity<Long> banearProducto(
            @PathVariable Long productoId,
            @RequestParam String motivo,
            @RequestParam Long adminId) {

        Notificacion notificacion = userService.banearProducto(productoId, motivo, adminId);
		NotificacionDto notificacionDto = NotificacionConversor.toDto(notificacion);
		return ResponseEntity.ok(productoId);
    }


	@GetMapping("/{usuarioId}/notificacionesMarcadas")
    public ResponseEntity<List<NotificacionDto>> obtenerYMarcarNotificaciones(@PathVariable Long usuarioId) {
        List<Notificacion> notificaciones = userService.obtenerNotificacionesMarcadas(usuarioId);
		List<NotificacionDto> notificacionesDto = notificaciones.stream()
				.map(NotificacionConversor::toDto)
				.collect(Collectors.toList());
        return ResponseEntity.ok(notificacionesDto);
    }

	@GetMapping("/{usuarioId}/notificaciones")
    public ResponseEntity<List<NotificacionDto>> obtenerNotificaciones(@PathVariable Long usuarioId) {
        List<Notificacion> notificaciones = userService.obtenerNotificaciones(usuarioId);
		List<NotificacionDto> notificacionesDto = notificaciones.stream()
				.map(NotificacionConversor::toDto)
				.collect(Collectors.toList());
        return ResponseEntity.ok(notificacionesDto);
    }

	@GetMapping("/{userId}/notificaciones/unread-count")
    public int getUnreadNotificationsCount(@PathVariable Long userId) {
        return userService.getUnreadNotificationsCount(userId);
    }



    @GetMapping("/list-banned")
    public ResponseEntity<List<ProductoAndImagenDto>> findBannedProducts() throws InstanceNotFoundException {
        List<Producto> productosBaneados = productoService.findBannedProducts();

        List<ProductoAndImagenDto> productosDto = productosBaneados.stream()
            .map(producto -> {
                try {
                    List<ProductoImagen> imagenes = productoService.getProductoImagen(producto.getId());
                    return ProductoConversor.toProductoAndImagenDto(producto, imagenes);
                } catch (InstanceNotFoundException e) {
                    throw new RuntimeException("Producto no encontrado con ID: " + producto.getId(), e);
                }
            })
            .collect(Collectors.toList());

        return ResponseEntity.ok(productosDto);
    }


	@PostMapping("/desbanear")
    public ResponseEntity<Long> desbanearProducto(@RequestParam Long productoId) throws InstanceNotFoundException {
        userService.desbanearProducto(productoId);
        return ResponseEntity.ok(productoId);
    }
}
