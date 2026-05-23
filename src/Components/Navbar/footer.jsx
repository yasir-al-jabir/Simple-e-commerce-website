// src/components/common/Footer.js
import React from 'react';
import './footer.css';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaLinkedin, FaWhatsapp, FaDiscord } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="container footer-content">
        <div className="footer-left">
          <p>&copy; 2025 Bookish. All Rights Reserved.</p>
          <p>A University Project by [Your Name Here]</p>
        </div>
        <div className="footer-links-grid">
          <div className="footer-links-col">
            <a href="#help">Help Center</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact Us</a>
            <a href="#shipping">Shipping & Returns</a>
            <a href="#order-tracking">Order Tracking</a>
            <a href="#returns">Returns & Refunds</a>
          </div>
          <div className="footer-links-col">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#conditions">Conditions</a>
            <a href="#cookies">Cookie Policy</a>
            <a href="#legal">Legal Notice</a>
            <a href="#copyright">Copyright Info</a>
          </div>
          <div className="footer-links-col">
            <a href="#community">Community Guidelines</a>
            <a href="#security">Security</a>
            <a href="#accessibility">Accessibility</a>
            <a href="#feedback">Feedback</a>
            <a href="#careers">Careers</a>
            <a href="#sitemap">Sitemap</a>
          </div>
        </div>
        <div className="footer-social">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebookF /></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FaTwitter /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube /></a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
          <a href="https://discord.com" target="_blank" rel="noopener noreferrer" aria-label="Discord"><FaDiscord /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;