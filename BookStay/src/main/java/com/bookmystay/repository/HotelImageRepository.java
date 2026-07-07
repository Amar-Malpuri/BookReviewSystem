package com.bookmystay.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import com.bookmystay.entities.HotelImage;

public interface HotelImageRepository extends JpaRepository<HotelImage, Long> {

	List<HotelImage> findByHotel_HotelId(Long hotelId);

	@Modifying
	// Tells my Spring JPA ki yeh ek UPDATE/Delete Query hai

	@Query("UPDATE HotelImage h SET h.isPrimary = false WHERE h.hotel.hotelId = :hotelId")
	/*
	 * A hotel has many images.
	 * 
	 * Only one image should be the main/primary one.
	 * Before choosing a new primary image, We have to run this method to reset all of them. 
	 *
	 **/
	
	void clearPrimaryForHotel(Long hotelId);
}