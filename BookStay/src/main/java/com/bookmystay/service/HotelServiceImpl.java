package com.bookmystay.service;

import java.util.ArrayList;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.bookmystay.dto.HotelRequestDTO;
import com.bookmystay.dto.HotelResponseDTO;
import com.bookmystay.dto.HotelStatusUpdateDTO;
import com.bookmystay.entities.Hotel;
import com.bookmystay.entities.User;
import com.bookmystay.enums.HotelStatus;
import com.bookmystay.exception.InvalidRequestException;
import com.bookmystay.exception.ResourceNotFoundException;
import com.bookmystay.repository.HotelRepository;
import com.bookmystay.repository.UserRepository;

import lombok.RequiredArgsConstructor;


@Service
@Transactional
@RequiredArgsConstructor

public class HotelServiceImpl implements HotelService {
	
	private final HotelRepository hotelRepo;
	private final UserRepository userRepo;
	private final ModelMapper mapper = new ModelMapper();
	
	
	@Override
	public HotelResponseDTO addHotel(HotelRequestDTO dto) {
		
		User manager = userRepo.findById(dto.getManagerId())
				.orElseThrow(() -> new ResourceNotFoundException("Manager Not Found"));		
		
		
		Hotel hotel = mapper.map(dto, Hotel.class);
		hotel.setManager(manager);
		// Default Value while adding new hotels;
		hotel.setStatus(HotelStatus.PENDING);
		
		
		return mapper.map(hotelRepo.save(hotel), HotelResponseDTO.class);		
	}

	@Override
	public List<HotelResponseDTO> getAllApprovedHotels() {
		
		List<HotelResponseDTO> list = new ArrayList<>();
				
		/*
		 * First we need to find or fetch all the APPROVED hotels 
		 * */
		list =  hotelRepo.findByStatus(HotelStatus.APPROVED)
				.stream()
				// 2. Now we need to covert all the hotel object fetched to HotelResponseDTO using ModelMapper
			
				.map(hotel -> mapper.map(hotel, HotelResponseDTO.class))
				
				// 3. Return the fetched returns as List
				
				.toList();
		
		return list;
	}

	@Override
	public String updateHotelStatus(HotelStatusUpdateDTO dto) {
		
		Hotel hotel = hotelRepo.findById(dto.getHotelId())
				.orElseThrow(() -> new ResourceNotFoundException("Hotel does not exists"));
		
		// But what if user gives a status that is not in my enum
		
		try {
			hotel.setStatus(HotelStatus.valueOf(dto.getStatus().toUpperCase()));
		}
		
		catch (Exception e) {
			throw new InvalidRequestException("Invalid Status Value");
		}
		
		hotelRepo.save(hotel);
		
		return "Hotel Status Updated to: " + hotel.getStatus();
	}

	
	@Override
	public List<HotelResponseDTO> getHotelsByManagerId(Long managerId) {
		
		List<HotelResponseDTO> list = new ArrayList<>();
		
		list = hotelRepo.findByManager_UserId(managerId)
				.stream()
				.map(hotel -> mapper.map(hotel, HotelResponseDTO.class))
				.toList();
		
		return list;
		
	}

	@Override
	public HotelResponseDTO getHotelById(Long id) {
		
		Hotel hotel = hotelRepo.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Hotel Not Found"));
		
		return mapper.map(hotel, HotelResponseDTO.class);
	}
	
	@Override
	public List<HotelResponseDTO> getAllHotels() {
	    return hotelRepo.findAll()
	        .stream()
	        .map(hotel -> mapper.map(hotel, HotelResponseDTO.class))
	        .toList();
	}
	
}
