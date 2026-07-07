package com.bookmystay.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bookmystay.dto.HotelRequestDTO;
import com.bookmystay.dto.HotelStatusUpdateDTO;
import com.bookmystay.service.HotelService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/hotels")
@RequiredArgsConstructor

public class HotelController {
	
	private final HotelService hotelService;
	
	/*
	 * Manager - Create a hotel
	 * URL: /hotels
	 * Method: POST
	 * Input: HotelRequestDTO
	 * Output: HotelResponseDTO
	 * */
	
	@PostMapping
	public ResponseEntity<?> createHotel(@RequestBody @Valid HotelRequestDTO dto){
		return ResponseEntity.ok(hotelService.addHotel(dto));
	}
	
	
	/*
	 * Get all Approved Hotels
	 * URL: /hotels
	 * Method: GET
	 * */
	
	@GetMapping
	public ResponseEntity<?> getallHotels(){
		return ResponseEntity.ok(hotelService.getAllApprovedHotels());
	}
	
	
	/*
	 * ADMIN can approve / reject a hotel
	 * URL: /hotels/status
	 * Method: POST
	 * Input: Hotel ID + status(PENDING/APPROVED/REJECTED)
	 * */
	@PutMapping("/status")
	public ResponseEntity<?> updateHotelStatus(@RequestBody @Valid HotelStatusUpdateDTO dto){
		return ResponseEntity.ok(hotelService.updateHotelStatus(dto));
	}
	
	
	/*
	 * View Hotel by Manager ID
	 * URL: /hotels/manager/{managerId}
	 * Method: GET
	 * */
	@GetMapping("/manager/{id}")
	public ResponseEntity<?> getHotelsByManager(@PathVariable Long id){
		return ResponseEntity.ok(hotelService.getHotelsByManagerId(id));
	}
	
	
	/*
	 * Get Hotels By ID
	 * URL: /hotels/{id}
	 * Method: GET
	 * */
	@GetMapping("/{id}")
	public ResponseEntity<?> getHotelById(@PathVariable Long id){
		return ResponseEntity.ok(hotelService.getHotelById(id));
	}
	
	/*ADMIN - View all hotels (any status)
	* URL: /hotels/admin
	* Method: GET
	*/
	@GetMapping("/admin")
	public ResponseEntity<?> getAllHotelsForAdmin() {
	    return ResponseEntity.ok(hotelService.getAllHotels());
	}
}
