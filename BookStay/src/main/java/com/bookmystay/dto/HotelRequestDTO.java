package com.bookmystay.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class HotelRequestDTO {
	
	@NotBlank(message = "Hotel Name is required")
	private String name;
	
	@NotBlank(message = "Address is required")
	private String address;
	
	@NotBlank(message = "Location is required")
	private String location;
	
	
	private String description;
	
	@NotBlank(message = "Manager ID required")
	private Long managerId;
	
	
}
