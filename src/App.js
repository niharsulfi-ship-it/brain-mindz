import React from "react";
import Navbar from "../src/Pages/Navbar";
import Home from "../src/Pages/Home";
import About from "../src/Pages/About";
import Footer from "../src/Footer";
import Events from "./Pages/Events";
import "./index.css";
import EventsSection from "./Pages/EventsSection";
import Moment from "../src/Pages/Moment";
import MasterSection from "./Pages/MasterSection";
import TestimonialSection from "./Pages/Testimonial";
import Banner from '../src/Pages/Banner.js';

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Events />
      <EventsSection />
      <Moment />
      <MasterSection />
      <TestimonialSection />
      <Banner />
      <Footer />
    </>
  );
}

export default App;
