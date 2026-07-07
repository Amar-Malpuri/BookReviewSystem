package com.bookmystay.dto;

import java.time.LocalDate;

import com.bookmystay.enums.BookingStatus;
import com.bookmystay.enums.RoomType;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor

public class BookingResponseDTO {
	
	private Long id;
	private Long customerId;
	private Long hotelId;
	private Long roomId;
	private LocalDate checkInDate;
	private LocalDate checkOutDate;
	private BookingStatus status;
	
	// Adding hotelName and roomType to be displayed in the frontend
	private String hotelName;
	private RoomType roomType;
	private String customerName; // for manager view
}
