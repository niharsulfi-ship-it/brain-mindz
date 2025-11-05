import React, { useEffect, useRef } from "react";
import About1 from '../Images/About1.jpg';
import About2 from '../Images/About2.jpg';
import About3 from '../Images/About3.jpg';

const About = () => {
  const countersRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      const position = countersRef.current[0]?.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.3;
      if (position < screenPosition) {
        countersRef.current.forEach((counter) => {
          const updateCount = () => {
            const target = +counter.getAttribute("data-target");
            const count = +counter.innerText;
            const increment = target / 100;
            if (count < target) {
              counter.innerText = Math.ceil(count + increment);
              setTimeout(updateCount, 30);
            } else {
              counter.innerText = target;
            }
          };
          updateCount();
        });
        window.removeEventListener("scroll", handleScroll);
      }
    };
    window.addEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="about" className="about">
      <h2>About us</h2>
      <h3>More Than a Hall, A Memory Maker</h3>
      <div className="about-content">
        <div className="about-images">
          <img src={About1} alt="Stage 1" />
          <img src={About2}alt="Stage 2" />
          <img src={About3} alt="Stage 3" />
        </div>
        <div className="about-text">
          <p>
            Celebrations are about togetherness, and at Bala Saraswathi
            Conventional Hall, we create a welcoming space where families come
            together to share joy, love, and tradition. With 25+ years of
            excellence, we go beyond being just a hall—we are curators of
            memories.
          </p>
          <p>
            Every detail, from the seamless blend of luxury and tradition to our
            personalized service, is carefully designed to make your big day
            extraordinary. Here, every occasion becomes more than an event—it
            transforms into a cherished moment that unites families,
            strengthens bonds, and lasts forever.
          </p>
          <div className="stats">
            {[25, 25, 25].map((num, i) => (
              <div className="stat" key={i}>
                <span
                  className="counter"
                  data-target={num}
                  ref={(el) => (countersRef.current[i] = el)}
                >
                  0
                </span>
                +<p>Years of Experience</p>
              </div>
            ))}
          </div>
          <button className="legacy-btn">
            A Legacy of Celebrations in Thoothukudi
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
