import api from "./api";

export const getReviewsByHotel = async (hotelId) => {
  const res = await api.get(`/reviews/hotel/${hotelId}`);
  return res.data;
};

export const addReview = async (reviewData) => {
  const res = await api.post("/reviews", reviewData);
  return res.data;
};
