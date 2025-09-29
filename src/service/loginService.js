import axios from "axios";

const API_URL = "http://localhost:3000";

export const loginUser = async (username, password) => {
  try {
    const res = await axios.post(`${API_URL}/login`, { username, password });
    const { token } = res.data;

    localStorage.setItem("token", token);

    console.log("Token received:", token);
    return token;
  } catch (err) {
    console.error("Login failed:", err.response?.data || err.message);
    throw err;
  }
};
