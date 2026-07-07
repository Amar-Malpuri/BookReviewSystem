package com.bookmystay.dto;

import com.bookmystay.enums.RoomType;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor @AllArgsConstructor
public class RoomResponseDTO {
	
	private Long id;
	private RoomType roomType;
	private Double price;
	private Boolean availability;
	private Long hotelId;
		
}
