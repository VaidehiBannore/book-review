import { useEffect, useState } from "react";

function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/books");
        const data = await res.json();
        setBooks(data);
      } catch (err) {
        console.error("Error fetching books:", err);
      }
    };

    fetchBooks();
  }, []);

  return (
    <div className="card">
      <h2>📚 Book Catalogue</h2>
      {books.length === 0 ? (
        <p>No books found.</p>
      ) : (
        <div className="book-list">
          {books.map((book) => (
            <div className="book-card" key={book._id}>
              <h3>{book.title}</h3>
              <p><strong>Author:</strong> {book.author}</p>
              {book.review && <p><strong>Review:</strong> {book.review}</p>}
              {book.rating && <p><strong>Rating:</strong> ⭐ {book.rating}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Books;
