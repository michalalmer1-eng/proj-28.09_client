import React from "react";
import booksService from "./service/booksService";
import { loginUser,logoutUser } from "./service/loginService";

function App() {
  const handleFetchBooks = async () => {
    try {
      const data = await booksService.getAllBooks();
      console.log("Books:", data);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  const handleAddBook = async () => {
    try {
      const newBook = { id: Date.now(), title: "ספר חדש", author: "מחבר כלשהו" };
      const added = await booksService.addBook(newBook);
      console.log("Book added:", added);
    } catch (error) {
      console.error("Error adding book:", error);
    }
  };
  const handleLogin = async () => {
    try {
      const token = await loginUser("michal", "1234");
       alert("Login successful! Token saved to localStorage.");
    } catch (err) {
      alert("Login failed!");
    }
  };
  const handleLogout = async () => {
    try {
      await logoutUser();
      alert("Logout successful! Token removed from localStorage.");
    } catch (err) {
      alert("Logout failed!");
    }
  };

  return (
    <div className="App">
      <h1>ספרים</h1>
      <button onClick={handleLogin}>Login</button>
      <button onClick={handleLogout}>Logout</button>
      <button onClick={handleFetchBooks}>fetchBooks</button>
      <button onClick={handleAddBook}>addBook</button>
    </div>
  );
}

export default App;
