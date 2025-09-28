import { useState } from "react";
import "./App.css";
import BookList from "./components/BookList";
import BorrowedBooks from "./components/BorrowedBooks";
import { calculateDueDate, initialBooks } from "./data/books";

function App() {
  const [books, setBooks] = useState(initialBooks);
  const [activeTab, setActiveTab] = useState("browse");
  const [borrowerName, setBorrowerName] = useState("");

  const borrowBook = (bookId) => {
    if (!borrowerName.trim()) {
      alert("Please enter your name to borrow a book");
      return;
    }

    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book.id === bookId
          ? {
              ...book,
              available: false,
              borrowedBy: borrowerName,
              dueDate: calculateDueDate(),
            }
          : book
      )
    );
  };

  const returnBook = (bookId) => {
    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book.id === bookId
          ? { ...book, available: true, borrowedBy: null, dueDate: null }
          : book
      )
    );
  };

  const borrowedBooks = books.filter((book) => !book.available);
  const availableBooks = books.filter((book) => book.available);

  return (
    <div className="app">
      <header className="app-header">
        <h1>📚 Library Management System</h1>
        <div className="user-input">
          <label htmlFor="borrower-name">Your Name:</label>
          <input
            id="borrower-name"
            type="text"
            value={borrowerName}
            onChange={(e) => setBorrowerName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>
      </header>

      <nav className="app-nav">
        <button
          className={activeTab === "browse" ? "active" : ""}
          onClick={() => setActiveTab("browse")}
        >
          Browse Books ({availableBooks.length})
        </button>
        <button
          className={activeTab === "borrowed" ? "active" : ""}
          onClick={() => setActiveTab("borrowed")}
        >
          Borrowed Books ({borrowedBooks.length})
        </button>
      </nav>

      <main className="app-main">
        {activeTab === "browse" && (
          <BookList
            books={availableBooks}
            onBorrowBook={borrowBook}
            borrowerName={borrowerName}
          />
        )}
        {activeTab === "borrowed" && (
          <BorrowedBooks books={borrowedBooks} onReturnBook={returnBook} />
        )}
      </main>
    </div>
  );
}

export default App;
