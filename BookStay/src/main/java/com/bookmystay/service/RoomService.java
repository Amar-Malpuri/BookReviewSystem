package com.bookmystay.service;

import java.util.List;

import com.bookmystay.dto.RoomAvailabilityUpdateDTO;
import com.bookmystay.dto.RoomRequestDTO;
import com.bookmystay.dto.RoomResponseDTO;

public interface RoomService {
	
	RoomResponseDTO addRoom(RoomRequestDTO dto);
	
	List<RoomResponseDTO> getRoomsbyHotel(Long hotelId);
	
	String updateRoomAvailability(RoomAvailabilityUpdateDTO dto);

}
