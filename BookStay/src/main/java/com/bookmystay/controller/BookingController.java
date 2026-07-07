package com.bookmystay.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bookmystay.dto.BookingRequestDTO;
import com.bookmystay.dto.BookingStatusUpdateDTO;
import com.bookmystay.service.BookingService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/bookings")
@RequiredArgsConstructor

public class BookingController {
	
	private final BookingService bookingService;
	
	/*
     * Customes booking kar sakte hai
     * URL: /bookings
     * METHOD": POST
     */
	
	@PostMapping
	public ResponseEntity<?> createBooking(@RequestBody @Valid BookingRequestDTO dto){
		return ResponseEntity.ok(bookingService.createBooking(dto));
	}
	
	/*
     * Manager can update the booking status
     * URL: /bookings/status
     * Method: PUT
     */
	
	@PutMapping("/status")
	public ResponseEntity<?> updateStatus(@RequestBody @Valid BookingStatusUpdateDTO dto) {
        return ResponseEntity.ok(bookingService.updateBookingStatus(dto));
    }
	
	/*
	 * User - Get Booking by customer
	 * URL: /bookings/customer/{id}
	 * Method: GET
	 * */
	
	@GetMapping("/customer/{id}")
	public ResponseEntity<?> getByCustomer(@PathVariable Long id){
		return ResponseEntity.ok(bookingService.getBookingsByCustomer(id));
	}
	
	/*
     * MANAGER/ADMIN — GET BOOKINGS FOR HOTEL
     * URL: /bookings/hotel/{hotelId}
     * Method: GET
     */
	
	@GetMapping("/hotel/{hotelId}")
    public ResponseEntity<?> getByHotel(@PathVariable Long hotelId) {
        return ResponseEntity.ok(bookingService.getBookingsByHotel(hotelId));
    }
	
}
