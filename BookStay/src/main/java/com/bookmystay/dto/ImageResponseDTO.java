package com.bookmystay.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor @AllArgsConstructor

public class ImageResponseDTO {
	
	private Long id;
    private Long hotelId;
    private String imageUrl;
    private Boolean isPrimary;
    
}
