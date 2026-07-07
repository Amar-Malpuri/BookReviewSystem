package com.bookmystay.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RoomAvailabilityUpdateDTO {
	
	@NotNull(message = "Room ID required")
	private Long roomId;
	
	@NotNull(message = "Availability must be true/false")
	private Boolean availability;
}
