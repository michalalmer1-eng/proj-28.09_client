import axios from "axios";

const API_URL = "http://localhost:3000";

const getAllBooks = async () => {
    const response = await axios.get(`${API_URL}/items`);
    return response.data;
};
const addBook=async(book)=>{
    const response = await axios.post(`${API_URL}/items`,book);
    return response.data;
  }


export default { getAllBooks,addBook };
