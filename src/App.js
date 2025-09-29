import React from "react";
import booksService from "./service/booksService";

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

  return (
    <div className="App">
      <h1>ספרים</h1>
      <button onClick={handleFetchBooks}>משוך ספרים</button>
      <button onClick={handleAddBook}>הוסף ספר</button>
    </div>
  );
}

export default App;
