import "./BorrowedBooks.css";

function BorrowedBooks({ books, onReturnBook }) {
  // Helper function to check if book is overdue
  const isOverdue = (dueDate) => {
    const today = new Date().toISOString().split("T")[0];
    return dueDate < today;
  };

  // Helper function to calculate days until due
  const getDaysUntilDue = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="borrowed-books">
      <h2>Currently Borrowed Books</h2>

      {books.length === 0 ? (
        <div className="no-borrowed-books">
          <p>No books are currently borrowed.</p>
        </div>
      ) : (
        <div className="borrowed-books-grid">
          {books.map((book) => {
            const daysUntilDue = getDaysUntilDue(book.dueDate);
            const overdue = isOverdue(book.dueDate);

            return (
              <div
                key={book.id}
                className={`borrowed-book-card ${overdue ? "overdue" : ""}`}
              >
                <div className="book-info">
                  <h3 className="book-title">{book.title}</h3>
                  <p className="book-author">by {book.author}</p>
                  <p className="book-category">{book.category}</p>
                  <p className="borrowed-by">
                    Borrowed by: <strong>{book.borrowedBy}</strong>
                  </p>
                  <p className="due-date">
                    Due: {new Date(book.dueDate).toLocaleDateString()}
                  </p>
                  <div
                    className={`status ${
                      overdue
                        ? "overdue"
                        : daysUntilDue <= 3
                        ? "due-soon"
                        : "on-time"
                    }`}
                  >
                    {overdue
                      ? `⚠️ Overdue by ${Math.abs(daysUntilDue)} day(s)`
                      : daysUntilDue === 0
                      ? "🟡 Due today"
                      : daysUntilDue <= 3
                      ? `🟡 Due in ${daysUntilDue} day(s)`
                      : `✅ ${daysUntilDue} days remaining`}
                  </div>
                </div>
                <div className="book-actions">
                  <button
                    className="return-btn"
                    onClick={() => onReturnBook(book.id)}
                  >
                    Return Book
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {books.length > 0 && (
        <div className="borrowed-summary">
          <div className="summary-stats">
            <div className="stat">
              <span className="stat-number">{books.length}</span>
              <span className="stat-label">Total Borrowed</span>
            </div>
            <div className="stat">
              <span className="stat-number">
                {books.filter((book) => isOverdue(book.dueDate)).length}
              </span>
              <span className="stat-label">Overdue</span>
            </div>
            <div className="stat">
              <span className="stat-number">
                {
                  books.filter(
                    (book) =>
                      getDaysUntilDue(book.dueDate) <= 3 &&
                      !isOverdue(book.dueDate)
                  ).length
                }
              </span>
              <span className="stat-label">Due Soon</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BorrowedBooks;
