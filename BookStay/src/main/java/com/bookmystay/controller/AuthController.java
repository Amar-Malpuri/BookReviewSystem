package com.bookmystay.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bookmystay.dto.AuthRequestDTO;
import com.bookmystay.dto.RegisterUserRequestDTO;
import com.bookmystay.service.AuthService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor

public class AuthController {
	
	private final AuthService authService;
	
	/*
	 * User Login
	 * URL: /auth/login
	 * Method: POST
	 * Input: email + password
	 * Output: AuthResponse DTO (id, name, role, message)
	 * */
	
	@PostMapping("/login")
	
	public ResponseEntity<?> login(@RequestBody @Valid AuthRequestDTO dto){
			return ResponseEntity.ok(authService.login(dto));
	}
	
	/*
	 * User Registration
	 * URL: /auth/register
	 * Method: POST
	 * Input: RegisterUserRequest DTO
	 * Who all can register? Customer or Manager
	 * */
	
	@PostMapping("/register")
	
	public ResponseEntity<?> register(@RequestBody @Valid RegisterUserRequestDTO dto){
		return ResponseEntity.ok(authService.registerUser(dto));
	}
	
	
}
