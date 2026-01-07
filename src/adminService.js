import api from "./axios";

export const promoteUser = async (userId) => {
  const res = await api.post("/api/Admin/promote", {
    userId,
  });
  return res.data;
};
export const verifyUserDocument = async (userId) => {
  return api.post("/api/Admin/verify-document", { userId });
};
export const demoteAdmin = async (userId) => {
  const res = await api.post("/api/Admin/demote", {
    userId,
  });
  return res.data;
};

export const addBalance = async (userId, amount) => {
  const res = await api.post("/api/Admin/add-balance", {
    userId,
    amount: Number(amount),
  });
  return res.data;
};
