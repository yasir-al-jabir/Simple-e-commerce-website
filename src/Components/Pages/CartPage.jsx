// src/pages/CartPage.js
import React from 'react';
import Cart from '../cart/Cart'; // Adjust the import path as necessary

const CartPage = ({ cartItems, onRemoveFromCart }) => {
  return (
    <div>
      <Cart cartItems={cartItems} onRemoveFromCart={onRemoveFromCart} />
    </div>
  );
};

export default CartPage;