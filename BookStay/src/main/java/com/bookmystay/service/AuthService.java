package com.bookmystay.service;

import com.bookmystay.dto.AuthRequestDTO;
import com.bookmystay.dto.AuthResponseDTO;
import com.bookmystay.dto.RegisterUserRequestDTO;

public interface AuthService {
	
	AuthResponseDTO login(AuthRequestDTO dto);
	
	AuthResponseDTO registerUser(RegisterUserRequestDTO dto);
	
}
