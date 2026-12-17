package com.urbanfit.urbanfit.rest.dtos;

import com.urbanfit.urbanfit.model.entities.Usuario;

public class UsuarioConversor {
	
	private UsuarioConversor() {}
	
	public final static UsuarioDto toUserDto(Usuario user) {
		return new UsuarioDto(
			user.getId(), 
			user.getUserName(), 
			user.getFirstName(), 
			user.getLastName(), 
			user.getEmail(),
			user.getRole().toString(),
			(user.getMarca() != null) ? user.getMarca().getId() : null
		);
	}
	
	public final static Usuario toUser(UsuarioDto userDto) {
		Usuario user = new Usuario(
			userDto.getUserName(), 
			userDto.getPassword(), 
			userDto.getFirstName(), 
			userDto.getLastName(),
			userDto.getEmail()
		);

		return user;
	}
	
	public final static AuthenticatedUserDto toAuthenticatedUserDto(String serviceToken, Usuario user) {
		return new AuthenticatedUserDto(serviceToken, toUserDto(user));
	}
}
