import api from "./api";

export const createBooking = async (bookingData) => {
  const res = await api.post("/bookings", bookingData);
  return res.data;
};

export const getBookingsByCustomer = async (customerId) => {
  const res = await api.get(`/bookings/customer/${customerId}`);
  return res.data;
};

export const getBookingsByHotel = async (hotelId) => {
  const res = await api.get(`/bookings/hotel/${hotelId}`);
  return res.data;
};

export const updateBookingStatus = async (bookingId, status) => {
  const res = await api.put("/bookings/status", { bookingId, status });
  return res.data;
};
