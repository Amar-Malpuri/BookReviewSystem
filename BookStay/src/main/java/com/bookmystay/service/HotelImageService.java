package com.bookmystay.service;

import java.util.List;

import com.bookmystay.dto.ImageResponseDTO;
import com.bookmystay.dto.ImageUploadRequestDTO;

public interface HotelImageService {
	
	ImageResponseDTO uploadImage(ImageUploadRequestDTO dto);

    String markPrimary(Long imageId);

    List<ImageResponseDTO> getImagesByHotel(Long hotelId);
}
