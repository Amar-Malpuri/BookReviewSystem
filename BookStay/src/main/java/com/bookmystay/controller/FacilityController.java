package com.bookmystay.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bookmystay.dto.FacilityRequestDTO;
import com.bookmystay.dto.HotelFacilityMapRequestDTO;
import com.bookmystay.service.FacilityService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/facilities")
@RequiredArgsConstructor

public class FacilityController {
	
	private final FacilityService facilityService;
	
	 /*
     * ADMIN/MANAGER — ADD NEW FACILITY TYPE
     * URL: /facilities
     * Method: POST
     */
	
	@PostMapping
	public ResponseEntity<?> addFacility(@RequestBody @Valid FacilityRequestDTO dto){
		return ResponseEntity.ok(facilityService.addFacility(dto));
	}
	
	/*
	 * Manager - Assign Facility to Hotel
	 * URL: /facilities/assign
	 * Method: POST
	 * */
	
	@PostMapping("/assign")
	public ResponseEntity<?> assignFacilityToHotel(@RequestBody @Valid HotelFacilityMapRequestDTO dto){
		return ResponseEntity.ok(facilityService.assignFacility(dto));
	}
	
	/*
	 * View Available Facilities
	 * URL: /facilities
	 * Method: GET
	 * */
	
	@GetMapping
    public ResponseEntity<?> getAllFacilities() {
        return ResponseEntity.ok(facilityService.getAllFacilities());
    }
	
	
	/*
	 * View Facilities for a hotel
	 * URL: /facilities/hotel/{hotelId}
	 * Method: GET
	 * */
	
	@GetMapping("/hotel/{hotelId}")
    public ResponseEntity<?> getFacilitiesByHotel(@PathVariable Long hotelId) {
		return ResponseEntity.ok(facilityService.getFacilitiesByHotel(hotelId));
    }
}
