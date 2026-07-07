package com.bookmystay.dto;

import com.bookmystay.enums.HotelStatus;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter @Setter
@AllArgsConstructor
@NoArgsConstructor

public class HotelResponseDTO {
	
	private Long id;
	private String name;
	private String address;
	private String location;
	private String description;
	private Double rating;
	private HotelStatus status;
	
}
