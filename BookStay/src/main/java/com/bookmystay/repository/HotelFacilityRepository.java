package com.bookmystay.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bookmystay.entities.HotelFacility;

public interface HotelFacilityRepository extends JpaRepository<HotelFacility, Long> {
    List<HotelFacility> findByHotel_HotelId(Long hotelId);
}
