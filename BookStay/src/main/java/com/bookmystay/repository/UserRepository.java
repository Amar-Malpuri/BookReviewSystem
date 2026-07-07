package com.bookmystay.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bookmystay.entities.User;

public interface UserRepository extends JpaRepository<User, Long> {
	
	Optional<User> findByEmailAndPassword(String name, String password);
	
	boolean existsByEmail(String email);
	
	Optional<User> findByEmail(String email);

}
