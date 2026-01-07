import api from "./axios";

export const getAdmins = async () => {
  const res = await api.get("/api/Admin/users");
  return res.data;
};

export const getUsers = async () => {
  const res = await api.get("/api/Users");
  return res.data;
};
