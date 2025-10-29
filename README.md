# 📚 Library Management System

A modern, responsive library management application built with React and Vite. This system allows users to browse books, borrow them, and track their borrowed items with due dates and overdue notifications.

Live url: https://library-management-sigma-ten.vercel.app/

![Library Management Screenshot](src/assets/librarymanagement.png)


## ✨ Features

- **Browse Books**: View all available books with search and category filtering
- **Borrow Books**: Simple borrowing process with user name tracking
- **Return Books**: Easy book return functionality
- **Due Date Tracking**: Automatic calculation of due dates (14 days from borrow date)
- **Overdue Notifications**: Visual indicators for overdue books
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Instant updates when books are borrowed or returned

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd library-management
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check for code issues

## 📱 How to Use

### Borrowing a Book

1. Enter your name in the header input field
2. Browse available books using the search bar or category filter
3. Click "Borrow Book" on any available book
4. The book will be moved to your borrowed books list with a due date

### Returning a Book

1. Navigate to the "Borrowed Books" tab
2. Find the book you want to return
3. Click "Return Book" to make it available again

### Search and Filter

- Use the search bar to find books by title or author
- Filter books by category using the dropdown menu
- View the count of available books and borrowed books in the navigation tabs

## 🏗️ Project Structure

```
src/
├── components/
│   ├── BookList.jsx          # Component for displaying available books
│   ├── BookList.css          # Styles for book listing
│   ├── BorrowedBooks.jsx     # Component for displaying borrowed books
│   └── BorrowedBooks.css     # Styles for borrowed books
├── data/
│   └── books.js              # Mock data and helper functions
├── App.jsx                   # Main application component
├── App.css                   # Main application styles
├── main.jsx                  # Application entry point
└── index.css                 # Global styles
```

## 🎨 Features in Detail

### Book Status Tracking

- **Available**: Books that can be borrowed
- **Borrowed**: Books currently checked out with borrower name and due date
- **Overdue**: Books past their due date with warning indicators
- **Due Soon**: Books due within 3 days with yellow alerts

### Search and Filter Options

- Search by book title or author name
- Filter by categories: Fiction, Fantasy, Mystery, Romance, Non-Fiction
- Real-time filtering as you type

### Responsive Design

- Mobile-friendly interface
- Adaptive grid layouts
- Touch-friendly buttons and controls
- Readable typography on all screen sizes

## 👨‍💻 Built With

- **React** - Frontend library for building user interfaces
- **Vite** - Fast build tool and development server
- **CSS3** - Modern styling with gradients and animations
- **JavaScript ES6+** - Modern JavaScript features
