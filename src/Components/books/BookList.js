// src/components/books/BookList.js
import React from 'react';
import BookCard from './BookCard';
import './BookList.css'; // Create this CSS file

const BookList = ({ books, onAddToCart }) => {
  return (
    <div className="book-list">
      {books.map(book => (
        <BookCard key={book.id} book={book} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
};

export default BookList;