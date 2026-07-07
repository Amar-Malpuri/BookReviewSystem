package com.bookmystay.service;

import java.util.ArrayList;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.bookmystay.dto.FacilityRequestDTO;
import com.bookmystay.dto.FacilityResponseDTO;
import com.bookmystay.dto.HotelFacilityMapRequestDTO;
import com.bookmystay.entities.Facility;
import com.bookmystay.entities.Hotel;
import com.bookmystay.entities.HotelFacility;
import com.bookmystay.exception.ResourceNotFoundException;
import com.bookmystay.repository.FacilityRepository;
import com.bookmystay.repository.HotelFacilityRepository;
import com.bookmystay.repository.HotelRepository;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor

public class FacilityServiceImpl implements FacilityService {
	
	private final FacilityRepository facilityRepo;
    private final HotelRepository hotelRepo;
    private final HotelFacilityRepository hotelFacilityRepo;
    private final ModelMapper mapper = new ModelMapper();
	
	@Override
	public FacilityResponseDTO addFacility(FacilityRequestDTO dto) {
		
		Facility facility = new Facility();
		
		facility.setName(dto.getName());
        facility.setDescription(dto.getDescription());
        
		return mapper.map(facilityRepo.save(facility), FacilityResponseDTO.class);
	}

	@Override
	public String assignFacility(HotelFacilityMapRequestDTO dto) {
		
		//Search hotel
		
		Hotel hotel = hotelRepo.findById(dto.getHotelId())
				.orElseThrow(() -> new ResourceNotFoundException("Hotel Not Found"));
		
		Facility facility = facilityRepo.findById(dto.getFacilityId())
                .orElseThrow(() -> new ResourceNotFoundException("Facility not found"));
		
		HotelFacility mapping = new HotelFacility();
		
		mapping.setHotel(hotel);
		mapping.setFacility(facility);
		
		hotelFacilityRepo.save(mapping);
		
		return "Facility assigned to hotel successfully";
	}

	@Override
	public List<FacilityResponseDTO> getAllFacilities() {
		
		List<FacilityResponseDTO> list = new ArrayList<>();
		
		list = facilityRepo.findAll()
				.stream()
				.map(fac -> mapper.map(fac, FacilityResponseDTO.class))
				.toList();
		
		return list;
	}

	@Override
	public List<FacilityResponseDTO> getFacilitiesByHotel(Long hotelId) {

		List<FacilityResponseDTO> list = new ArrayList<>();
		
		list = hotelFacilityRepo.findByHotel_HotelId(hotelId)
	            .stream()
	            .map(hotelFacility -> mapper.map(hotelFacility.getFacility(), FacilityResponseDTO.class))
	            .toList();

	    return list;
	}

}
