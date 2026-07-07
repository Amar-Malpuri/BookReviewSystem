package com.bookmystay.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bookmystay.dto.ImageUploadRequestDTO;
import com.bookmystay.service.HotelImageService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/hotel-images")
@RequiredArgsConstructor

public class HotelImageController {
	
	private final HotelImageService imageService;

    /*
     * UPLOAD IMAGE FOR HOTEL
     * URL: POST /hotel-images
     */
    @PostMapping
    public ResponseEntity<?> upload(@Valid @RequestBody ImageUploadRequestDTO dto) {
        return ResponseEntity.ok(imageService.uploadImage(dto));
    }

    /*
     * SET PRIMARY HOTEL IMAGE
     * URL → PUT /hotel-images/primary/{imageId}
     */
    @PutMapping("/primary/{id}")
    public ResponseEntity<?> setPrimary(@PathVariable Long id) {
        return ResponseEntity.ok(imageService.markPrimary(id));
    }

    /*
     * GET ALL IMAGES OF A HOTEL
     * URL → GET /hotel-images/hotel/{hotelId}
     */
    @GetMapping("/hotel/{hotelId}")
    public ResponseEntity<?> getByHotel(@PathVariable Long hotelId) {
        return ResponseEntity.ok(imageService.getImagesByHotel(hotelId));
    }

}
