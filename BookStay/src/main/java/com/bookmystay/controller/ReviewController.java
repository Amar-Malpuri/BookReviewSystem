package com.bookmystay.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bookmystay.dto.ReviewRequestDTO;
import com.bookmystay.service.ReviewService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/reviews")
@RequiredArgsConstructor

public class ReviewController {
	
	private final ReviewService reviewService;
	
	/*
	 * Customer can add review
	 * URL: /reviews
	 * Method: POST
	 * */
	
	@PostMapping
    public ResponseEntity<?> addReview(@RequestBody @Valid ReviewRequestDTO dto) {
        return ResponseEntity.ok(reviewService.addReview(dto));
	}
	/*
	 * Get Reviews for a particular hotel\
	 * URL: /reviews/hotel/{hotelId}
	 * Method: GET
	 * */
	
	@GetMapping("/hotel/{hotelId}")
    public ResponseEntity<?> getReviewsByHotel(@PathVariable Long hotelId) {
        return ResponseEntity.ok(reviewService.getReviewsForHotel(hotelId));
    }
}
