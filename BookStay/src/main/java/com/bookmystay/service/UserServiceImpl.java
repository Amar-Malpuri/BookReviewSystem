package com.bookmystay.service;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.bookmystay.dto.PasswordChangeDTO;
import com.bookmystay.dto.UserResponseDTO;
import com.bookmystay.dto.UserUpdateDTO;
import com.bookmystay.entities.User;
import com.bookmystay.enums.UserStatus;
import com.bookmystay.exception.AuthenticationException;
import com.bookmystay.exception.ResourceNotFoundException;
import com.bookmystay.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional

public class UserServiceImpl implements UserService {
	
	private final UserRepository userRepo;
    private final ModelMapper mapper = new ModelMapper();
    
	@Override
	public List<UserResponseDTO> getAllUsers() {
		
		return userRepo.findAll()
				.stream()
				.map(user -> mapper.map(user, UserResponseDTO.class))
				.toList();
	}

	@Override
	public String updateStatus(Long id, boolean active) {
		 
		User user = userRepo.findById(id)
	                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
		 
		user.setStatus(active ? UserStatus.ACTIVE : UserStatus.INACTIVE);
		
		userRepo.save(user);

        return "User status changed to " + user.getStatus();
	}

	@Override
	public UserResponseDTO getUserById(Long id) {
		
		 User user = userRepo.findById(id)
	                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
		 
		 return mapper.map(user, UserResponseDTO.class);
		 
	}

	@Override
	public UserResponseDTO updateUser(Long id, UserUpdateDTO dto) {
		
		User user = userRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        user.setName(dto.getName());
        user.setEmail(dto.getEmail());

        return mapper.map(userRepo.save(user), UserResponseDTO.class);
	
	}

	@Override
	public String changePassword(PasswordChangeDTO dto) {
		
		User user = userRepo.findByEmail(dto.getEmail())
                .orElseThrow(() -> new AuthenticationException("Invalid email"));

        if (!user.getPassword().equals(dto.getOldPassword()))
            throw new AuthenticationException("Incorrect old password");

        user.setPassword(dto.getNewPassword());
        userRepo.save(user);

        return "Password updated successfully!";
	}

}
