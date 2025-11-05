import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaPlay } from "react-icons/fa";
import TestimonialImg from '../Images/Testimonial.jpg';

const testimonials = [
  {
    id: 1,
    name: "Veronica Gleason",
    role: "CEO of Adverti",
    text: "Lorem ipsum dolor sit amet consectetur. Consequat auctor consectetur nunc vitae dolor blandit. Elit enim massa etiam neque laoreet lorem sed.",
    image: TestimonialImg,
  },
  {
    id: 2,
    name: "Daniel White",
    role: "Creative Director",
    text: "Aliquam gravida urna non nulla facilisis, et condimentum eros tincidunt. Curabitur ac leo sit amet lorem consequat.",
    image: TestimonialImg,
  },
  {
    id: 3,
    name: "Sarah Johnson",
    role: "Marketing Lead",
    text: "Ut vel eros nec odio ullamcorper facilisis. Sed viverra ex ut sapien hendrerit, in maximus lacus pulvinar.",
    image: TestimonialImg,
      },
];

const Testimonial = () => {
  return (
    <section className="testimonial-section">
      <div className="testimonial-header">
        <h2>Voices Of Memories</h2>
        <p>Where smiles become stories</p>
      </div>

<Swiper
  modules={[Navigation]}
  navigation={true}
  loop={true}
  grabCursor={true}
  slidesPerView={2}
  spaceBetween={30}
  centeredSlides={true}
  className="testimonial-swiper"
>

        {testimonials.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="testimonial-card">
              <div className="testimonial-left">
                <p className="testimonial-tag">Testimonial</p>
                <h3>WHAT THEY SAY ABOUT US?</h3>
                <FaPlay className="play-icon" />
                <h2>{item.name}</h2>
                <p className="role">{item.role}</p>
              </div>

              <div className="testimonial-right">
                <img src={item.image} alt={item.name} />
                <p className="message">{item.text}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonial;
