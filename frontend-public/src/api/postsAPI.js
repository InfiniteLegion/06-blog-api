import api from "./axios.js";

export const getAllPosts = async () => {
  const { data } = await api.get("/posts/all");
  return data;
};

export const getPostsPage = async (page, limit, signal) => {
  const { data } = await api.get("/posts", { params: { page, limit }, signal });
  return data;
};
