package com.bookmystay.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bookmystay.entities.Hotel;
import com.bookmystay.enums.HotelStatus;

public interface HotelRepository extends JpaRepository<Hotel, Long> {
	
	List<Hotel> findByStatus(HotelStatus status);
	
	List<Hotel> findByManager_UserId(long managerId);
}
