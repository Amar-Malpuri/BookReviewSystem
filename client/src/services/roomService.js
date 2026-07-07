import api from "./api";

export const getRoomsByHotel = async (hotelId) => {
  const res = await api.get(`/rooms/hotel/${hotelId}`);
  return res.data;
};