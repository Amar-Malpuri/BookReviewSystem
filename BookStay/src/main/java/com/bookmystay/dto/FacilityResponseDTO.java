package com.bookmystay.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor @AllArgsConstructor

public class FacilityResponseDTO {
	
	private Long id;
	
	private String name;
	
	private String description;
}
