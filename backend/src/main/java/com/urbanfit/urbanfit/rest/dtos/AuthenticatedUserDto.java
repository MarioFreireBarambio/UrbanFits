package com.urbanfit.urbanfit.rest.dtos;

import com.fasterxml.jackson.annotation.JsonProperty;

public class AuthenticatedUserDto {
	
	private String serviceToken;
	private UsuarioDto userDto;

	public AuthenticatedUserDto() {}
	
	public AuthenticatedUserDto(String serviceToken, UsuarioDto userDto) {
		
		this.serviceToken = serviceToken;
		this.userDto = userDto;
		
	}

	public String getServiceToken() {
		return serviceToken;
	}

	public void setServiceToken(String serviceToken) {
		this.serviceToken = serviceToken;
	}

	@JsonProperty("user")
	public UsuarioDto getUserDto() {
		return userDto;
	}

	public void setUserDto(UsuarioDto userDto) {
		this.userDto = userDto;
	}

}
