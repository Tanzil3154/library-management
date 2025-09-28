import { useState } from "react";
import "./BookList.css";

function BookList({ books, onBorrowBook, borrowerName }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Get unique categories
  const categories = ["all", ...new Set(books.map((book) => book.category))];

  // Filter books based on search term and category
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || book.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="book-list">
      <div className="search-controls">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by title or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="category-filter">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "all" ? "All Categories" : category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="books-grid">
        {filteredBooks.length === 0 ? (
          <div className="no-books">
            <p>No books found matching your criteria.</p>
          </div>
        ) : (
          filteredBooks.map((book) => (
            <div key={book.id} className="book-card">
              <div className="book-info">
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">by {book.author}</p>
                <p className="book-category">{book.category}</p>
                <p className="book-isbn">ISBN: {book.isbn}</p>
              </div>
              <div className="book-actions">
                <button
                  className="borrow-btn"
                  onClick={() => onBorrowBook(book.id)}
                  disabled={!borrowerName.trim()}
                >
                  {!borrowerName.trim()
                    ? "Enter name to borrow"
                    : "Borrow Book"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="results-count">
        Showing {filteredBooks.length} of {books.length} available books
      </div>
    </div>
  );
}

export default BookList;
