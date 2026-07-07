package com.bookmystay.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor @AllArgsConstructor

public class ImageUploadRequestDTO {
	
	@NotNull(message = "Hotel ID required")
    private Long hotelId;

    @NotBlank(message = "Image URL required")
    private String imageUrl;

    private Boolean isPrimary = false; // default false

}
