package com.bookmystay.service;

import java.util.ArrayList;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.bookmystay.dto.RoomAvailabilityUpdateDTO;
import com.bookmystay.dto.RoomRequestDTO;
import com.bookmystay.dto.RoomResponseDTO;
import com.bookmystay.entities.Hotel;
import com.bookmystay.entities.Room;
import com.bookmystay.enums.RoomType;
import com.bookmystay.exception.ResourceNotFoundException;
import com.bookmystay.repository.HotelRepository;
import com.bookmystay.repository.RoomRepository;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor

public class RoomServiceImpl implements RoomService {
	
	private final RoomRepository roomRepo;
	private final HotelRepository hotelRepo;
	private final ModelMapper mapper = new ModelMapper();
	
	
	@Override
	public RoomResponseDTO addRoom(RoomRequestDTO dto) {
		Hotel hotel = hotelRepo.findById(dto.getHotelId())
				.orElseThrow(() -> new ResourceNotFoundException("Hotel Not Found"));
		
		Room room = new Room();
		
		room.setHotel(hotel);
		room.setRoomType(RoomType.valueOf(dto.getRoomType().toUpperCase()));
		room.setPrice(dto.getPrice());
		room.setAvailability(dto.getAvailability());
		
		return mapper.map(roomRepo.save(room), RoomResponseDTO.class);
	}

	@Override
	public List<RoomResponseDTO> getRoomsbyHotel(Long hotelId) {
		
		List<RoomResponseDTO> list = new ArrayList<>();
		
		list = roomRepo.findByHotel_HotelId(hotelId)
				.stream()
				.map(room -> {
					RoomResponseDTO dto = mapper.map(room, RoomResponseDTO.class);
					dto.setHotelId(room.getHotel().getHotelId());
					return dto;
				})
				.toList();
		
		return list;
	}

	@Override
	public String updateRoomAvailability(RoomAvailabilityUpdateDTO dto) {
		
		Room room = roomRepo.findById(dto.getRoomId())
				.orElseThrow(() -> new ResourceNotFoundException("Room not found"));
		
		room.setAvailability(dto.getAvailability());
		roomRepo.save(room);
		
		return "Room availability updated successfully";
	}

}
