package com.bookmystay.service;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import com.bookmystay.dto.AuthRequestDTO;
import com.bookmystay.dto.AuthResponseDTO;
import com.bookmystay.dto.RegisterUserRequestDTO;
import com.bookmystay.entities.User;
import com.bookmystay.enums.Role;
import com.bookmystay.enums.UserStatus;
import com.bookmystay.exception.AuthenticationException;
import com.bookmystay.exception.InvalidRequestException;
import com.bookmystay.repository.UserRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;


@Service
@Transactional
@RequiredArgsConstructor

public class AuthServiceImpl implements AuthService {
	
	private final UserRepository userRepo;
	private final ModelMapper mapper = new ModelMapper();
	
	
	@Override
	public AuthResponseDTO login(AuthRequestDTO dto) {
		
		User user = userRepo.findByEmailAndPassword(dto.getEmail(), dto.getPassword())
				.orElseThrow(() -> new AuthenticationException("Invalid User or Password"));
		
		AuthResponseDTO response = mapper.map(user, AuthResponseDTO.class);
		response.setMessage("Login is Successful");
		return response;
	}

	@Override
	public AuthResponseDTO registerUser(RegisterUserRequestDTO dto) {
		
		if (userRepo.existsByEmail(dto.getEmail())) {
			throw new InvalidRequestException("Email already exists");
		}
		
		User user = new User();
		
		user.setName(dto.getName());
		user.setEmail(dto.getEmail());
		user.setPassword(dto.getPassword());
		user.setRole(Role.valueOf(dto.getRole().toUpperCase()));
		user.setStatus(UserStatus.ACTIVE);
		
		User saved = userRepo.save(user);
		
		
		AuthResponseDTO response = mapper.map(saved, AuthResponseDTO.class);
		response.setMessage("Registration Successful");
		return response;
	}

}
