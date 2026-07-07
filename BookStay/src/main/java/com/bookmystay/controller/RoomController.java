package com.bookmystay.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bookmystay.dto.RoomAvailabilityUpdateDTO;
import com.bookmystay.dto.RoomRequestDTO;
import com.bookmystay.service.RoomService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/rooms")
@RequiredArgsConstructor

public class RoomController {
	
	private final RoomService roomService;
	
	/*
	 * MANAGER — ADD ROOM TO HOTEL
     * URL: /rooms
     * Method: POST
     * Input → RoomRequestDTO
     * Output → RoomResponseDTO
	 * */
	
	@PostMapping
	public ResponseEntity<?> addRoom(@RequestBody @Valid RoomRequestDTO dto){
		return ResponseEntity.ok(roomService.addRoom(dto));
	}
	
	/*
	 * Get Rooms by HOTEL
	 * URL: /rooms/hotel/{hotelId}
	 * Method: GET
	 * */
	
	@GetMapping("/hotel/{hotelId}")
	public ResponseEntity<?> getRoomsbyHotel(@PathVariable @Valid Long hotelId){
		return ResponseEntity.ok(roomService.getRoomsbyHotel(hotelId));
	}
	
	/*
	 * Update Room Availability
	 * URL: /rooms/availability
	 * Method: PUT
	 * */
	
	@PutMapping("/availability")
	public ResponseEntity<?> updateAvailability(@RequestBody @Valid RoomAvailabilityUpdateDTO dto){
		return ResponseEntity.ok(roomService.updateRoomAvailability(dto));
	}
	
	
}
