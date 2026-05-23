// src/pages/ShopPage.js
import React, { useState } from 'react';
import {books} from '../Data/books';
import BookList from '../books/BookList';
import CategoryFilter from '../books/CategoryFilter';
import './Store.css';

const Store = ({ onAddToCart }) => {
  const [filteredBooks, setFilteredBooks] = useState(books);
  const categories = ['All', ...new Set(books.map(book => book.category))];

  const handleFilterChange = (category) => {
    if (category === 'All') {
      setFilteredBooks(books);
    } else {
      setFilteredBooks(books.filter(book => book.category === category));
    }
  };
 
  return (
    <div className="shop-page">
      <h2>Our Collection</h2>
      <CategoryFilter categories={categories} onFilterChange={handleFilterChange} />
      <BookList books={filteredBooks} onAddToCart={onAddToCart} />
    </div>
  );
};

export default Store;