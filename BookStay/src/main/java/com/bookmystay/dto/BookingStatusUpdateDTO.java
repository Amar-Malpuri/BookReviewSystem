package com.bookmystay.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor @AllArgsConstructor

public class BookingStatusUpdateDTO {
	
	@NotNull(message = "Booking ID required")
    private Long bookingId;

    @NotNull(message = "Status required (BOOKED/CANCELLED/COMPLETED)")
    private String status;
}
