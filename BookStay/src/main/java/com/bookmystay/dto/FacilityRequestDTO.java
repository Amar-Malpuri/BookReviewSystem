package com.bookmystay.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor @AllArgsConstructor

public class FacilityRequestDTO {
	
	@NotBlank(message = "Facility name required")
	private String name;
	
	private String description;
}
