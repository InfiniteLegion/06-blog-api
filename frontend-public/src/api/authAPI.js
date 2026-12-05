import api from "./axios.js";

export const registerUser = async (form) => {
  const { data } = await api.post("/auth/register", form);
  return data;
};

export const loginUser = async (form) => {
  const { data } = await api.post("/auth/login", form);
  return data;
};
