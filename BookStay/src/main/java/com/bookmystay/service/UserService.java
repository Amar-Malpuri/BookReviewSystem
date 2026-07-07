package com.bookmystay.service;

import java.util.List;

import com.bookmystay.dto.PasswordChangeDTO;
import com.bookmystay.dto.UserResponseDTO;
import com.bookmystay.dto.UserUpdateDTO;

public interface UserService {
	
	List<UserResponseDTO> getAllUsers();

    String updateStatus(Long id, boolean active);

    UserResponseDTO getUserById(Long id);

    UserResponseDTO updateUser(Long id, UserUpdateDTO dto);

    String changePassword(PasswordChangeDTO dto);

}
