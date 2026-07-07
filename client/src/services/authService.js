import api from "./api";

export const loginApi = async (email, password) => {
  const res = await api.post("/auth/login", { email, password });
  return res.data; // { id, name, role, message }
};

export const registerApi = async ({ name, email, password, role }) => {
  const res = await api.post("/auth/register", { name, email, password, role });
  return res.data; // same structure
};
