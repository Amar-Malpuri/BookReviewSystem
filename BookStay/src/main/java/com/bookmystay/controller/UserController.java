package com.bookmystay.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.bookmystay.dto.PasswordChangeDTO;
import com.bookmystay.dto.UserUpdateDTO;
import com.bookmystay.service.UserService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

	private final UserService userService;

	/*
	 * ADMIN — VIEW ALL USERS GET /users
	 */

	@GetMapping
	public ResponseEntity<?> getAllUsers() {
		return ResponseEntity.ok(userService.getAllUsers());
	}

	/*
	 * ADMIN — ACTIVATE/DEACTIVATE USER ACCOUNT PUT
	 * /users/status/{id}?active=true/false
	 */

	@PutMapping("/status/{id}")
	public ResponseEntity<?> updateUserStatus(@PathVariable Long id, @RequestParam boolean active) {
		return ResponseEntity.ok(userService.updateStatus(id, active));
	}

	/*
	 * GET PROFILE OF A SINGLE USER GET /users/{id}
	 */

	@GetMapping("/{id}")
	public ResponseEntity<?> getUserById(@PathVariable Long id) {
		return ResponseEntity.ok(userService.getUserById(id));
	}

	/*
	 * USER — UPDATE BASIC DETAILS (name,email) PUT /users/{id}
	 */

	@PutMapping("/{id}")
	public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody @Valid UserUpdateDTO dto) {
		return ResponseEntity.ok(userService.updateUser(id, dto));
	}

	/*
	 * USER — CHANGE PASSWORD PUT /users/change-password
	 */

	@PutMapping("/change-password")
	public ResponseEntity<?> changePassword(@RequestBody @Valid PasswordChangeDTO dto) {
		return ResponseEntity.ok(userService.changePassword(dto));
	}
}