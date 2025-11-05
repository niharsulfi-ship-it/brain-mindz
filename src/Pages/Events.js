import React from "react";
import Gallery1 from "../Images/Gallery1.jpg";
import Gallery2 from "../Images/Gallery2.jpg";
import Gallery3 from "../Images/Gallery3.jpg";
import Gallery4 from "../Images/Gallery4.jpg";

const Events = () => {
  return (
    <section className="events-gallery">
      <div className="gallery-wrapper">
        <div className="gallery-item">
          <div className="img-container">
            <img src={Gallery1} alt="Gallery 1" />
            <div className="play-btn">&#9658;</div>
          </div>
          <div className="img-container">
            <img src={Gallery2} alt="Gallery 2" />
            <div className="play-btn">&#9658;</div>
          </div>
        </div>

        <div className="gallery-center">
          <h2 className="script-heading">Happiness</h2>
          <h3>in Every Frame</h3>
          <p>
            Browse through our gallery and experience the beauty, joy, and
            grandeur that fill our venue with timeless memories. Browse through
            our gallery and experience the beauty, joy, and grandeur that fill
            our venue with timeless memories. Browse through our gallery and
            experience the beauty, joy, and grandeur that fill our venue with
            timeless memories.
          </p>
          <button className="book-btn">Book now</button>
        </div>

        <div className="gallery-item">
          <div className="img-container">
            <img src={Gallery3} alt="Gallery 3" />
            <div className="play-btn">&#9658;</div>
          </div>
          <div className="img-container">
            <img src={Gallery4} alt="Gallery 4" />
            <div className="play-btn">&#9658;</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
