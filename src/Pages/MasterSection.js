import React from "react";
import { FaChair, FaBed, FaUsers, FaCar } from "react-icons/fa";
import BackgroundImg from "../Images/MasterSection.jpg";

const MasterSection = () => {
  return (
    <section
      className="master-section"
      style={{ backgroundImage: `url(${BackgroundImg})` }}
    >
      <div className="master-overlay">
        <div className="master-content">
          <h2 className="master-title">When Moments Turn Into Masterpieces</h2>
          <p className="master-description">
            Browse through our gallery and experience the beauty, joy, and
            grandeur that fill our venue with timeless memories. Browse through
            our gallery and experience the beauty, joy, and grandeur that fill
            our venue with timeless memories. Browse through our gallery and
            experience the beauty, joy, and grandeur that fill our venue with
            timeless memories.
          </p>

          <div className="master-features">
            <div className="master-feature-box">
              <FaChair className="master-icon" />
              <span>Marriage Hall Chairs Without Cloth Covers</span>
            </div>
            <div className="master-feature-box">
              <FaBed className="master-icon" />
              <span>2 A/C Room In The Stage For Bride And Groom</span>
            </div>
            <div className="master-feature-box">
              <FaUsers className="master-icon" />
              <span>A/C Marriage Hall Of 1000 Guests Seating Capacity</span>
            </div>
            <div className="master-feature-box">
              <FaCar className="master-icon" />
              <span>Car Parking For 225 Cars</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MasterSection;
