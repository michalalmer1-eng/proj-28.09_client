import axios from "axios";

const API_URL = "http://localhost:3000";

const getAllBooks = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${API_URL}/items`, {
    headers: {
      Authorization: `Bearer ${token}`, 
    },
  });

  return response.data;
};

const addBook=async(book)=>{
    const response = await axios.post(`${API_URL}/items`,book);
    return response.data;
  }

const register = async (username, password) => {
  const response = await axios.post(`${API_URL}/register`, { username, password });
  return response.data;
};



export default { getAllBooks,addBook ,register};
