import api from "./axios.js";

export const getAllCategories = async (signal) => {
  const { data } = await api.get("/categories", { signal });
  return data;
};
