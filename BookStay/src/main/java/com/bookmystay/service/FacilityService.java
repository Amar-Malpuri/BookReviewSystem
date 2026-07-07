package com.bookmystay.service;

import java.util.List;

import com.bookmystay.dto.FacilityRequestDTO;
import com.bookmystay.dto.FacilityResponseDTO;
import com.bookmystay.dto.HotelFacilityMapRequestDTO;

public interface FacilityService {
	
	FacilityResponseDTO addFacility(FacilityRequestDTO dto);
	
	String assignFacility(HotelFacilityMapRequestDTO dto);
	
	List<FacilityResponseDTO> getAllFacilities();
	
	List<FacilityResponseDTO> getFacilitiesByHotel(Long hotelId);
}
