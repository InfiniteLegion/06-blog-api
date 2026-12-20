import api from "./axios.js";

export const getAllPosts = async () => {
  const { data } = await api.get("/posts/all");
  return data;
};

export const getPostsPage = async (page, limit, signal) => {
  const { data } = await api.get("/posts", { params: { page, limit }, signal });
  return data;
};

export const getPostById = async (id, signal) => {
  const { data } = await api.get(`/posts/${id}`, { signal });
  return data;
};

export const createPost = async (form, signal) => {
  const { data } = await api.post("/posts", form, { signal });
  return data;
};
