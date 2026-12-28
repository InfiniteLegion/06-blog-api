import api from "./axios.js";

export const loginUser = async (form) => {
  const { data } = await api.post("/auth/login", form);
  return data;
};
