package com.bookmystay.dto;

import com.bookmystay.enums.Role;
import com.bookmystay.enums.UserStatus;

import lombok.Getter;
import lombok.Setter;

@Getter @Setter

public class UserResponseDTO {
	
	private Long id;
    private String name;
    private String email;
    private Role role;
    private UserStatus status;
    
}
