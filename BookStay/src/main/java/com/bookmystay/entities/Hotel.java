package com.bookmystay.entities;

import java.util.List;

import com.bookmystay.enums.HotelStatus;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "hotels")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class Hotel {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long hotelId;
	
	@ManyToOne
	@JoinColumn(name = "manager_id", nullable = false)
	private User manager;
	
	@Column(nullable = false, length = 300)
	private String name;
	
	@Column(nullable = false)	
	private String address;
	
	@Column(nullable = false)
	private String location;
	
	@Column(length = 3000)
	private String description;
	
	private Double rating = 0.0;
	
	@Enumerated(EnumType.STRING)
	private HotelStatus status = HotelStatus.PENDING;
	
	 @OneToMany(mappedBy = "hotel", cascade = CascadeType.ALL)
	 private List<Room> rooms;

	 @OneToMany(mappedBy = "hotel", cascade = CascadeType.ALL)
	 private List<HotelFacility> hotelFacilities;

	 @OneToMany(mappedBy = "hotel", cascade = CascadeType.ALL)
	 private List<HotelImage> images;

	 @OneToMany(mappedBy = "hotel")
	 private List<Booking> bookings;

	 @OneToMany(mappedBy = "hotel")
	 private List<Review> reviews;
	
	
	

}
