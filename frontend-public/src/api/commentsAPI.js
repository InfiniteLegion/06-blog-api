import api from "./axios.js";

export const getCommentsByPostId = async (postId, signal) => {
  const { data } = await api.get(`/posts/${postId}/comments`, { signal });
  return data;
};

export const sendComment = async (postId, comment, signal) => {
  const { data } = await api.post(`/posts/${postId}/comments`, comment, {
    signal,
  });

  return data;
};
