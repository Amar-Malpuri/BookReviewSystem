package com.bookmystay.service;

import java.util.ArrayList;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.bookmystay.dto.ImageResponseDTO;
import com.bookmystay.dto.ImageUploadRequestDTO;
import com.bookmystay.entities.Hotel;
import com.bookmystay.entities.HotelImage;
import com.bookmystay.exception.ResourceNotFoundException;
import com.bookmystay.repository.HotelImageRepository;
import com.bookmystay.repository.HotelRepository;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor

public class HotelImageServiceImpl implements HotelImageService {
	
	private final HotelImageRepository imgRepo;
    private final HotelRepository hotelRepo;
    private final ModelMapper mapper = new ModelMapper();
    
	@Override
	public ImageResponseDTO uploadImage(ImageUploadRequestDTO dto) {
		
		Hotel hotel = hotelRepo.findById(dto.getHotelId())
                .orElseThrow(() -> new ResourceNotFoundException("Hotel not found"));
		
		HotelImage img = new HotelImage();
		
        img.setHotel(hotel);
        img.setImageUrl(dto.getImageUrl());
        img.setIsPrimary(dto.getIsPrimary());
        
     // if uploading as primary then unset others
        
        if (dto.getIsPrimary()) {
            imgRepo.clearPrimaryForHotel(dto.getHotelId());
        }

        return mapper.map(imgRepo.save(img), ImageResponseDTO.class);
	}

	@Override
	public String markPrimary(Long imageId) {
		
		HotelImage img = imgRepo.findById(imageId)
                .orElseThrow(() -> new ResourceNotFoundException("Image not found"));

        // unset others → only one primary per hotel
        imgRepo.clearPrimaryForHotel(img.getHotel().getHotelId());

        img.setIsPrimary(true);
        imgRepo.save(img);

        return "Primary hotel image updated successfully.";
        
	}

	@Override
	public List<ImageResponseDTO> getImagesByHotel(Long hotelId) {
		
		List<ImageResponseDTO> list = new ArrayList<>();
		
		list = imgRepo.findByHotel_HotelId(hotelId)
                .stream().map(img -> mapper.map(img, ImageResponseDTO.class))
                .toList();
				
		return list;
		
	}

}
