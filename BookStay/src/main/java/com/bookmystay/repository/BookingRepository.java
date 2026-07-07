package com.bookmystay.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bookmystay.entities.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {
	
	List<Booking> findByCustomer_UserId(Long customerId);
	
	List<Booking> findByHotel_HotelId(Long hotelId);
	
}
