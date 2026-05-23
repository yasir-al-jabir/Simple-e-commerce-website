// src/components/books/BookCard.js
import React from 'react';
import './BookCard.css';

import { useState } from 'react';

const BookCard = ({ book, onAddToCart }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="book-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img src={book.cover} alt={book.title} />
      <div className="book-price-cart">
        <span className="price">${book.price.toFixed(2)}</span>
      </div>
      {hovered && (
        <div className="book-hover-info">
          <h3>{book.title}</h3>
          <p>{book.author}</p>
          <div className="book-extra-info">
            <span className="book-rating">★ {book.rating ? book.rating : 'N/A'}</span>
            <span className="book-sold">{book.sold ? book.sold : 'N/A'} sold</span>
            {book.discount && (
              <span className="book-discount">Discount: {book.discount}%</span>
            )}
          </div>
          <button className="btn-primary" onClick={() => onAddToCart(book)}>
            Add to Cart
          </button>
        </div>
      )}
    </div>
  );
};

export default BookCard;