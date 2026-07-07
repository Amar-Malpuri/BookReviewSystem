import api from "./api";

export const getImagesByHotel = async (hotelId) => {
  const res = await api.get(`/hotel-images/hotel/${hotelId}`);
  return res.data;
};
