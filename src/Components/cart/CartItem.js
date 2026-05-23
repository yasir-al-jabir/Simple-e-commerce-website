// src/components/cart/CartItem.js
import React from 'react';
import './CartItem.css'; // Create this CSS file

const CartItem = ({ item, onRemove }) => {
  return (
    <div className="cart-item">
      <img src={item.cover} alt={item.title} />
      <div className="item-details">
        <h3>{item.title}</h3>
        <p>{item.author}</p>
      </div>
      <div className="item-price">
        <span>${item.price.toFixed(2)}</span>
        <button onClick={() => onRemove(item.id)}>Remove</button>
      </div>
    </div>
  );
};

export default CartItem;