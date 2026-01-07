import api from "./axios";

export const updateUser = async (id, payload) => {
  const res = await api.put(`/api/Users/${id}`, payload);
  return res.data;
};

export const deleteUser = async (id) => {
  const res = await api.delete(`/api/Users/${id}`);
  return res.data;
};
