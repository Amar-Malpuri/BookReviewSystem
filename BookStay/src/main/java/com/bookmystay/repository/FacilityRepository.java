package com.bookmystay.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bookmystay.entities.Facility;

public interface FacilityRepository extends JpaRepository<Facility, Long> {

}
