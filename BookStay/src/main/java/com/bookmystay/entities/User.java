package com.bookmystay.entities;

import java.util.List;

import com.bookmystay.enums.Role;
import com.bookmystay.enums.UserStatus;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class User {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long userId;
	
	@Column(nullable = false, length = 300)
	private String name;
	
	@Column(unique = true, nullable = false)
	private String email;
	
	@Column(nullable = false)
	private String password;
	
	@Enumerated(EnumType.STRING)
	private Role role;
		
	@Enumerated(EnumType.STRING)
	private UserStatus status = UserStatus.ACTIVE;
	
	@OneToMany(mappedBy = "manager")
    private List<Hotel> hotels;

    @OneToMany(mappedBy = "customer")
    private List<Booking> bookings;

    @OneToMany(mappedBy = "customer")
    private List<Review> reviews;
	
	
	
	
}
