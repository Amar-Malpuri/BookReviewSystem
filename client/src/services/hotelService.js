import api from "./api";

// CUSTOMER / PUBLIC – already used for home / listing
export const getApprovedHotels = async () => {
  const res = await api.get("/hotels");
  return res.data;
};

// MANAGER – create a new hotel
export const createHotel = async (payload) => {
  // payload must match HotelRequestDTO:
  // { name, address, location, description, managerId }
  const res = await api.post("/hotels", payload);
  return res.data;
};

// MANAGER – get hotels owned by this manager
export const getHotelsByManager = async (managerId) => {
  const res = await api.get(`/hotels/manager/${managerId}`);
  return res.data;
};

// ADMIN – approve / reject / set pending by ID
export const updateHotelStatus = async (hotelId, status) => {
  const res = await api.put("/hotels/status", {
    hotelId,
    status, // "PENDING" | "APPROVED" | "REJECTED"
  });
  return res.data;
};

export const getHotelsForAdmin = async () => {
  const res = await api.get("/hotels/admin");
  return res.data;
};

// Optional helper – view one hotel if you need it anywhere
export const getHotelById = async (id) => {
  const res = await api.get(`/hotels/${id}`);
  return res.data;
};