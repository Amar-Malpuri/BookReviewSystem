package com.bookmystay.service;

import java.util.List;

import com.bookmystay.dto.BookingRequestDTO;
import com.bookmystay.dto.BookingResponseDTO;
import com.bookmystay.dto.BookingStatusUpdateDTO;

public interface BookingService {
	
	BookingResponseDTO createBooking(BookingRequestDTO dto);
	
	String updateBookingStatus(BookingStatusUpdateDTO dto);
	
	List<BookingResponseDTO> getBookingsByCustomer(Long customerId);
	
	List<BookingResponseDTO> getBookingsByHotel(Long hotelId);
}
