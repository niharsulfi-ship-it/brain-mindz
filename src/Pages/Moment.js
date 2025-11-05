import React from "react";
import Img1 from "../Images/moment1.jpg";
import Img2 from "../Images/moment2.jpg";
import Img3 from "../Images/moment3.jpg";
import Img4 from "../Images/moment4.jpg";
import Img5 from "../Images/moment5.jpg";
import Img6 from "../Images/moment6.jpg";
import Img7 from "../Images/moment7.jpg";

const MomentsInFocus = () => {
  return (
    <section className="moments-section">
      <div className="moments-header">
        <div className="moments-left">
          <h4>
            <span className="leaf-icon"></span> Moments In Focus{" "}
          </h4>
          <h2>Love’s Highlights in Every Frame</h2>
        </div>
        <div className="moments-right">
          <p>
            Step into frames filled with elegance, joy & heartfelt moments.
            From grand celebrations to intimate exchanges, our gallery shows not
            just what we look like but how your day feels here.
          </p>
        </div>
      </div>

      <div className="moments-gallery">
        <div className="gallery-row">
          <img src={Img1} alt="moment1" />
          <img src={Img2} alt="moment2" />
          <img src={Img3} alt="moment3" />
          <img src={Img4} alt="moment4" />
        </div>
        <div className="gallery-row">
          <img src={Img5} alt="moment5" />
          <img src={Img6} alt="moment6" />
          <img src={Img7} alt="moment7" />
        </div>
      </div>
    </section>
  );
};

export default MomentsInFocus;
