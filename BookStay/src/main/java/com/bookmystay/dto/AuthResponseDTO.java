package com.bookmystay.dto;

import com.bookmystay.enums.Role;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class AuthResponseDTO {
	
	private Long id;
	private String name;
	private String message;
	private Role role;
	
}
