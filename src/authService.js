import axios from "axios";

const API_URL = "http://pikmiapi.runasp.net";

export const login = async (email, password) => {
  const res = await axios.post(`${API_URL}/api/Auth/login`, {
    email,
    password,
  });
  return res.data;
};

export const forgotPassword = async (email) => {
  const res = await axios.post(
    `${API_URL}/api/Auth/forgot-password`,
    { email },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  return res.data;
};
