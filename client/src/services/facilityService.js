import api from "./api";

export const getAllFacilities = async () => {
  const res = await api.get("/facilities");
  return res.data;
};

export const getFacilitiesByHotel = async (hotelId) => {
  const res = await api.get(`/facilities/hotel/${hotelId}`);
  return res.data;
};
