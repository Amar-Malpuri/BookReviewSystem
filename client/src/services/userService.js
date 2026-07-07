import api from "./api";

export const getAllUsers = async () => {
  const res = await api.get("/users");
  return res.data;
};

export const updateUserStatus = async (userId, active) => {
  const res = await api.put(`/users/status/${userId}`, null, {
    params: { active },
  });
  return res.data;
};

export const getUserById = async (id) => {
  const res = await api.get(`/users/${id}`);
  return res.data;
};

export const updateUserProfile = async (id, payload) => {
  const res = await api.put(`/users/${id}`, payload);
  return res.data;
};

export const changePassword = async (payload) => {
  const res = await api.put("/users/change-password", payload);
  return res.data;
};
