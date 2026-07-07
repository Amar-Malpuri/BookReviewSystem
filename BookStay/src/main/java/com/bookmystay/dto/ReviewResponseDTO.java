package com.bookmystay.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor @NoArgsConstructor

public class ReviewResponseDTO {
	
	private Long id;
    private Long hotelId;
    private Long customerId;
    private Double rating;
    private String comment;
    private String createdAt;
}
