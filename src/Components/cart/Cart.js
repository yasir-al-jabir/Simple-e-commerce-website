// src/components/cart/Cart.js
import React from 'react';
import CartItem from './CartItem';
import './Cart.css'; // Create this CSS file

const Cart = ({ cartItems, onRemoveFromCart }) => {
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-container">
      <h2>Your Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map(item => (
            <CartItem key={item.id} item={item} onRemove={onRemoveFromCart} />
          ))}
          <div className="cart-total">
            <h3>Total: ${totalPrice.toFixed(2)}</h3>
            <button className="btn-primary">Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;