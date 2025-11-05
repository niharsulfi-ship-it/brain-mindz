import React from "react";
import Wedding from "../Images/Gallery1.jpg";
import Corporate from "../Images/Gallery2.jpg";
import Anniversary from "../Images/Gallery3.jpg";
import Banner from "../Images/Events.png";

const Events = () => {
  return (
    <section id="events" className="events-section">
      <div className="events-header">
        <div className="events-left">
          <h4 className="sub-heading">Events </h4>
          <h2 className="main-heading">A Grand Venue for Every Occasion</h2>
        </div>
        <div className="events-right">
          <p className="description">
            With stunning décor, seamless coordination, and flawless
            hospitality, every event becomes an unforgettable experience where
            each moment delights your guests.
          </p>
        </div>
      </div>

      <div className="event-cards">
        <div className="event-card wedding">
          <h3>Wedding</h3>
          <p>
            A stage of opulence for every union—our palatial setting embraces
            weddings of every size and style.
          </p>
          <img src={Wedding} alt="Wedding Event" />
          <button className="book-btn">Book Now →</button>
        </div>

        <div className="event-card corporate">
          <h3>Corporate Events</h3>
          <p>
            Host your corporate event with us — spacious, elegant, and suitable
            for up to 200 guests.
          </p>
          <img src={Corporate} alt="Corporate Event" />
          <button className="book-btn">Book Now →</button>
        </div>

        <div className="event-card anniversary">
          <h3>Anniversary Events</h3>
          <p>
            Relive your precious memories with a grand and elegant celebration.
          </p>
          <img src={Anniversary} alt="Anniversary Event" />
          <button className="book-btn">Book Now →</button>
        </div>
      </div>

     <div className="events-banner">
    <img src={Banner} alt="Banner" className="banner-img" />
    <div className="banner-overlay">
      <h2>“YOUR DREAM VENUE IS A CALL AWAY”</h2>
      <p>
        Let’s turn plans into reality. Get in touch with us today, and together we’ll design 
        a celebration that reflects your love, your style, and your forever.
      </p>
    </div>
  </div>
    </section>
  );
};

export default Events;
