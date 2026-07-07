package com.bookmystay.service;

import java.util.List;

import com.bookmystay.dto.ReviewRequestDTO;
import com.bookmystay.dto.ReviewResponseDTO;

public interface ReviewService {
	
	ReviewResponseDTO addReview(ReviewRequestDTO dto);

    List<ReviewResponseDTO> getReviewsForHotel(Long hotelId);
}
