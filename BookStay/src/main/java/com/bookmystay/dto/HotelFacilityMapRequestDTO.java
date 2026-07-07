package com.bookmystay.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor @AllArgsConstructor

public class HotelFacilityMapRequestDTO {
	
	@NotNull(message = "Hotel ID required")
	private Long hotelId;
	
	@NotNull(message = "Hotel ID required")
	private Long facilityId;
}
