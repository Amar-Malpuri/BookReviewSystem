package com.bookmystay.service;

import java.util.List;

import com.bookmystay.dto.HotelRequestDTO;
import com.bookmystay.dto.HotelResponseDTO;
import com.bookmystay.dto.HotelStatusUpdateDTO;

public interface HotelService {
	
	HotelResponseDTO addHotel(HotelRequestDTO dto);
	
	List<HotelResponseDTO> getAllApprovedHotels();
	
	List<HotelResponseDTO> getAllHotels();
	
	String updateHotelStatus(HotelStatusUpdateDTO dto);
	
	List<HotelResponseDTO> getHotelsByManagerId(Long managerId);
	
	HotelResponseDTO getHotelById(Long id);
}
