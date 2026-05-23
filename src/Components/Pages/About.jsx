import React from 'react';
import './StaticPage.css';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube, FaDiscord, FaWhatsapp, FaReddit } from 'react-icons/fa';

const About = () => {
  return (
    <div className="static-page">
      <h2>About Bookish 📖</h2>
      <p>
        Founded in 2025, Bookish was born from a simple idea: to make books accessible to everyone, everywhere. We are a passionate team of readers and tech enthusiasts dedicated to creating a seamless and enjoyable experience for discovering new authors and timeless classics.
      </p>
      <p>
        Our mission is to foster a global community of book lovers. We believe in the power of stories to inspire, educate, and connect us all.
      </p>



      
      <div className="social-links">
        <h3>Connect with us:</h3>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <FaFacebook size={40} style={{ marginRight: '10px', color: '#4267B2' }} />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
          <FaTwitter size={40} style={{ marginRight: '10px', color: '#1DA1F2' }} />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <FaInstagram size={40} style={{ marginRight: '10px', color: '#C13584' }} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedin size={40} style={{ marginRight: '10px', color: '#0077B5' }} />
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
          <FaYoutube size={40} style={{ marginRight: '10px', color: '#FF0000' }} />
        </a>
        <a href="https://discord.com" target="_blank" rel="noopener noreferrer" aria-label="Discord">
          <FaDiscord size={40} style={{ marginRight: '10px', color: '#5865F2' }} />
        </a>
        <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
          <FaWhatsapp size={40} style={{ marginRight: '10px', color: '#25D366' }} />
        </a>
        <a href="https://reddit.com" target="_blank" rel="noopener noreferrer" aria-label="Reddit">
          <FaReddit size={40} style={{ marginRight: '10px', color: '#FF4500' }} />
        </a>
      </div>
    </div>
  );
};

export default About;