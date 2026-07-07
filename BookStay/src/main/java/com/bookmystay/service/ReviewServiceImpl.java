package com.bookmystay.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.bookmystay.dto.ReviewRequestDTO;
import com.bookmystay.dto.ReviewResponseDTO;
import com.bookmystay.entities.Hotel;
import com.bookmystay.entities.Review;
import com.bookmystay.entities.User;
import com.bookmystay.exception.ResourceNotFoundException;
import com.bookmystay.repository.HotelRepository;
import com.bookmystay.repository.ReviewRepository;
import com.bookmystay.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor

public class ReviewServiceImpl implements ReviewService {
    
	private final HotelRepository hotelRepo;
    private final UserRepository userRepo;
	private final ReviewRepository reviewRepo;
	private final ModelMapper mapper = new ModelMapper();
	
	@Override
	public ReviewResponseDTO addReview(ReviewRequestDTO dto) {
		Hotel hotel = hotelRepo.findById(dto.getHotelId())
                .orElseThrow(() -> new ResourceNotFoundException("Hotel not found"));

        User customer = userRepo.findById(dto.getCustomerId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found"));
        
        Review review = new Review();
        
        review.setHotel(hotel);
        review.setCustomer(customer);
        review.setRating(dto.getRating());
        review.setComment(dto.getComment());
        review.setCreatedAt(LocalDateTime.now());
        
        Review saved = reviewRepo.save(review);
        
		return mapper.map(saved, ReviewResponseDTO.class);
	}

	@Override
	public List<ReviewResponseDTO> getReviewsForHotel(Long hotelId) {
		
		List<ReviewResponseDTO> list = new ArrayList<>();
		
		list = reviewRepo.findByHotel_HotelId(hotelId)
				.stream()
				.map(r -> {
					ReviewResponseDTO dto = mapper.map(r, ReviewResponseDTO.class);
					dto.setHotelId(r.getHotel().getHotelId());
					dto.setCustomerId(r.getCustomer().getUserId());
					return dto;
				})
				.toList();
		
		return list;
	}

}
