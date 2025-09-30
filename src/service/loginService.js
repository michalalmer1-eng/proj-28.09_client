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
export const logoutUser = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      console.warn("No token found in localStorage");
      return;
    }

    await axios.post(
      `${API_URL}/logout`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    localStorage.removeItem("token");
    console.log("Logged out successfully");
  } catch (err) {
    console.error("Logout failed:", err.response?.data || err.message);
    throw err;
  }
};
