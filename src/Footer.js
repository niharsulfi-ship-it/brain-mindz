import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Image from '../src/Images/logo.png';

const FooterSection = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-about">
          <img src={Image} alt="DreamVenue Logo" className="footer-logo-img" />
 
          <h1 className="footer-logo">Beyond Spaces</h1>
          <p className="footer-text">
            We Craft Experiences.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
          </div>
        </div>

        {/* Column 2 - Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Column 3 - Contact Info */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <ul>
            <li><FaMapMarkerAlt /> 123 Celebration Street, Chennai, India</li>
            <li><FaPhoneAlt /> +91 98765 43210</li>
            <li><FaEnvelope /> info@dreamvenue.com</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} DreamVenue. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default FooterSection;
