package com.bookmystay.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter @Setter
@AllArgsConstructor @NoArgsConstructor

public class HotelStatusUpdateDTO {
	
	@NotNull(message = "Hotel ID required")
	private Long hotelId;
	
	@NotNull(message = "Status must be PENDING/APPROVED/REJECTED")
	private String status;
}
