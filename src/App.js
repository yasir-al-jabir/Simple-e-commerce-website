import React,{useState} from 'react'
import './App.css';
import { BrowserRouter as Router, Routes, Route,Navigate } from 'react-router-dom';
// ...pages
import Store from './Components/Pages/Store';
import Blogs from './Components/Pages/Blogs';
import About from './Components/Pages/About';
import Ourservice from './Components/Pages/Ourservice';

import Home from './Components/Pages/Home';
import Navbar from './Components/Navbar/Navbar';
import LoginPage from './Components/Loginsignup/LoginPage';
import Dashboard from './Components/Navbar//Dashboard';
import CartPage from './Components/Pages/CartPage'; // Import CartPage
import ReviewsPage from './Components/Pages/ReviewsPage';
import Footer from './Components/Navbar/footer';
const App = () => {
    const [cartItems, setCartItems] = useState([]); // Cart state

  // --- Cart Functions ---
  const addToCart = (book) => {
    // Check if the book is already in the cart
    const exist = cartItems.find((item) => item.id === book.id);
    if (exist) {
      // For simplicity, we won't handle quantity. We can just alert the user.
      alert('This book is already in your cart!');
    } else {
      setCartItems([...cartItems, book]);
      alert(`${book.title} added to cart!`);
    }
  };

  const removeFromCart = (bookId) => {
    setCartItems(cartItems.filter((item) => item.id !== bookId));
  };
  return (
    <Router>
      <div className="App">
        <Navbar />
        {/* {  <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </nav>  } */}

        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/home" element={<Home />} />
          <Route path="/Store" element={<Store onAddToCart={addToCart}/>} />
          <Route path="/reviews" element={<ReviewsPage/>} />
          <Route path="/Blogs" element={<Blogs />} />
          <Route path="/About" element={<About />} />
          <Route path="/cart" element={<CartPage cartItems={cartItems} onRemoveFromCart={removeFromCart} />} />
          <Route path="/Our-service" element={<Ourservice />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );

}

export default App;