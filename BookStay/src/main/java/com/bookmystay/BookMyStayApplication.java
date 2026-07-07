package com.bookmystay;

import org.modelmapper.Conditions;
import org.modelmapper.ModelMapper;
import org.modelmapper.convention.MatchingStrategies;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import com.bookmystay.dto.AuthResponseDTO;
import com.bookmystay.dto.BookingResponseDTO;
import com.bookmystay.dto.HotelResponseDTO;
import com.bookmystay.dto.ImageResponseDTO;
import com.bookmystay.dto.ReviewResponseDTO;
import com.bookmystay.dto.RoomResponseDTO;
import com.bookmystay.dto.UserResponseDTO;
import com.bookmystay.entities.Booking;
import com.bookmystay.entities.Hotel;
import com.bookmystay.entities.HotelImage;
import com.bookmystay.entities.Review;
import com.bookmystay.entities.Room;
import com.bookmystay.entities.User;

@SpringBootApplication
public class BookMyStayApplication {

	public static void main(String[] args) {
		SpringApplication.run(BookMyStayApplication.class, args);
	}

	@Bean // method level annotation - to declare a method returning java object
	ModelMapper modelMapper() {
		ModelMapper mapper = new ModelMapper();
		// configure mapper - to transfer the matching props (name + data type)
		mapper.getConfiguration().setMatchingStrategy(MatchingStrategies.STRICT)
				// configure mapper - not to transfer nulls from src -> dest
				.setPropertyCondition(Conditions.isNotNull());

		/*
		 * ============================ ID MAPPINGS ============================
		 */

		// USER → DTO
		mapper.typeMap(User.class, UserResponseDTO.class)
				.addMappings(m -> m.map(User::getUserId, UserResponseDTO::setId));

		mapper.typeMap(User.class, AuthResponseDTO.class)
				.addMappings(m -> m.map(User::getUserId, AuthResponseDTO::setId));

		// HOTEL → DTO
		mapper.typeMap(Hotel.class, HotelResponseDTO.class)
				.addMappings(m -> m.map(Hotel::getHotelId, HotelResponseDTO::setId));

		// ROOM → DTO
		mapper.typeMap(Room.class, RoomResponseDTO.class).addMappings(m -> {
			m.map(Room::getRoomId, RoomResponseDTO::setId);
			m.map(src -> src.getHotel().getHotelId(), RoomResponseDTO::setHotelId);
		});

		// BOOKING → DTO
		mapper.typeMap(Booking.class, BookingResponseDTO.class).addMappings(m -> {
			m.map(Booking::getBookingId, BookingResponseDTO::setId);
			m.map(src -> src.getCustomer().getUserId(), BookingResponseDTO::setCustomerId);
			m.map(src -> src.getHotel().getHotelId(), BookingResponseDTO::setHotelId);
			m.map(src -> src.getRoom().getRoomId(), BookingResponseDTO::setRoomId);

			m.map(src -> src.getHotel().getName(),
		              BookingResponseDTO::setHotelName);
		        m.map(src -> src.getRoom().getRoomType(),
		              BookingResponseDTO::setRoomType);
		        m.map(src -> src.getCustomer().getName(),
		                BookingResponseDTO::setCustomerName);

		});

		// REVIEW → DTO
		mapper.typeMap(Review.class, ReviewResponseDTO.class).addMappings(m -> {
			m.map(Review::getReviewId, ReviewResponseDTO::setId);
			m.map(src -> src.getHotel().getHotelId(), ReviewResponseDTO::setHotelId);
			m.map(src -> src.getCustomer().getUserId(), ReviewResponseDTO::setCustomerId);
		});

		// HOTEL IMAGE → DTO
		mapper.typeMap(HotelImage.class, ImageResponseDTO.class)
				.addMappings(m -> m.map(src -> src.getHotel().getHotelId(), ImageResponseDTO::setHotelId));

		return mapper;
		// Method rets configured ModelMapper bean to SC

	}

}
