import React from "react";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="overlay"></div>
      <div className="hero-content">
        <button className="play-btn">&#9658;</button>
        <h1>A Stage Built for Your Happiest Moments</h1>
        <p className="subtitle">Celebrate with Elegance, Cherish for a Lifetime</p>
        <div className="booking-form">
          <input type="date" />
          <input type="date" />
          <select>
            <option>MARRIAGE</option>
            <option>RECEPTION</option>
            <option>ENGAGEMENT</option>
          </select>
          <select>
            <option>CATERING</option>
            <option>DECORATION</option>
            <option>PHOTOGRAPHY</option>
          </select>
          <button className="submit-btn">Submit</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
