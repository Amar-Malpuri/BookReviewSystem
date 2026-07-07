package com.bookmystay.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor @AllArgsConstructor

public class BookingRequestDTO {
	
	@NotNull(message = "Customer ID is required")
	private Long customerId;
	
	@NotNull(message = "Hotel ID is required")
	private Long hotelId;
	
	@NotNull(message = "Room ID is required")
	private Long roomId;
	
	@NotNull(message = "Check-in date required")
	private LocalDate checkInDate;
	
	@NotNull(message = "Check-out date required")
	private LocalDate checkOutDate;
	
}
