package com.bookmystay.service;

import java.util.ArrayList;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.bookmystay.dto.BookingRequestDTO;
import com.bookmystay.dto.BookingResponseDTO;
import com.bookmystay.dto.BookingStatusUpdateDTO;
import com.bookmystay.entities.Booking;
import com.bookmystay.entities.Hotel;
import com.bookmystay.entities.Room;
import com.bookmystay.entities.User;
import com.bookmystay.enums.BookingStatus;
import com.bookmystay.exception.InvalidRequestException;
import com.bookmystay.exception.ResourceNotFoundException;
import com.bookmystay.repository.BookingRepository;
import com.bookmystay.repository.HotelRepository;
import com.bookmystay.repository.RoomRepository;
import com.bookmystay.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor

public class BookingServiceImpl implements BookingService {

	private final UserRepository userRepo;
	private final HotelRepository hotelRepo;
	private final RoomRepository roomRepo;
	private final BookingRepository bookingRepo;
	private final ModelMapper mapper = new ModelMapper();

	@Override
	public BookingResponseDTO createBooking(BookingRequestDTO dto) {
		User customer = userRepo.findById(dto.getCustomerId())
				.orElseThrow(() -> new ResourceNotFoundException("Customer not found"));

		Hotel hotel = hotelRepo.findById(dto.getHotelId())
				.orElseThrow(() -> new ResourceNotFoundException("Hotel not found"));

		Room room = roomRepo.findById(dto.getRoomId())
				.orElseThrow(() -> new ResourceNotFoundException("Room not found"));

		if (!room.getAvailability())
			throw new InvalidRequestException("Room not available");

		Booking booking = new Booking();

		booking.setCustomer(customer);
		booking.setHotel(hotel);
		booking.setRoom(room);
		booking.setCheckInDate(dto.getCheckInDate());
		booking.setCheckOutDate(dto.getCheckOutDate());
		booking.setStatus(BookingStatus.BOOKED);

		return mapper.map(bookingRepo.save(booking), BookingResponseDTO.class);
	}

	@Override
	public String updateBookingStatus(BookingStatusUpdateDTO dto) {

		Booking booking = bookingRepo.findById(dto.getBookingId())
				.orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
		try {
			booking.setStatus(BookingStatus.valueOf(dto.getStatus().toUpperCase()));
		} catch (Exception e) {
			throw new InvalidRequestException("Invalid booking status");
		}

		bookingRepo.save(booking);

		return "Booking Status updated to " + booking.getStatus();
	}

	@Override
	public List<BookingResponseDTO> getBookingsByCustomer(Long customerId) {

		List<BookingResponseDTO> list = new ArrayList<>();

		list = bookingRepo.findByCustomer_UserId(customerId).stream()
				.map(booking -> mapper.map(booking, BookingResponseDTO.class)).toList();

		return list;
	}

	@Override
	public List<BookingResponseDTO> getBookingsByHotel(Long hotelId) {

		List<BookingResponseDTO> list = new ArrayList<>();

		list = bookingRepo.findByHotel_HotelId(hotelId).stream()
				.map(booking -> mapper.map(booking, BookingResponseDTO.class)).toList();

		return list;
	}

}
