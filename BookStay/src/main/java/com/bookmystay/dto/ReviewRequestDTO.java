package com.bookmystay.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor @NoArgsConstructor

public class ReviewRequestDTO {
	
	@NotNull(message = "Hotel ID required")
	private Long hotelId;
	
	@NotNull(message = "Customer ID required")
	private Long customerId;
	
	@Min(value = 1) @Max(value = 5)
	private Double rating;
	
	@NotBlank(message = "Review comment cannot be empty")
	private String comment;
	
}
