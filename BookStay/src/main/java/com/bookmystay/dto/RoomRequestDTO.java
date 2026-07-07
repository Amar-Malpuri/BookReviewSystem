package com.bookmystay.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class RoomRequestDTO {
	
	@NotNull(message = "Hotel ID is required")
	private Long hotelId;
	
	@NotNull(message = "Room Type Required")
	private String roomType;
	
	@Min(value = 1000)
	@NotNull(message = "Price Required")
	private Double price;
	
	private Boolean availability = true;
	
}
