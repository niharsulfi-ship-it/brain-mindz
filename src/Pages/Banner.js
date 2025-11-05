import React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import BannerImg from "../Images/BannerImg.jpg"; // Replace with your own image

const BannerSection = () => {
  return (
    <section
      className="banner-section"
      style={{ backgroundImage: `url(${BannerImg})` }}
    >
      <div className="banner-overlay">
        {/* Left Arrow */}
        <button className="banner-arrow left">
          <FaArrowLeft />
        </button>

        {/* Centered Content */}
        <div className="banner-content">
          <h1 className="banner-title">Your Dream Venue is a Call</h1>
          <p className="banner-subtitle">
            From grand celebrations to intimate exchanges, our gallery shows not just what we look like but how your day feels here.
          </p>
          <button className="book-now-btn">
            Book Now <FaArrowRight className="arrow-icon" />
          </button>
        </div>

        {/* Right Arrow */}
        <button className="banner-arrow right">
          <FaArrowRight />
        </button>
      </div>
    </section>
  );
};

export default BannerSection;
