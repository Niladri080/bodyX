import React, { useEffect } from "react";
import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import Gallery from "../Components/Gallery";
import Features from "../Components/FeaturesClean";
import Why from "../Components/Why";
import Footer from "../Components/Footer";
import NewHero from "../Components/NewHero";

const Landing = () => {
  return (
    <div>
      <Navbar />
      {/* <Hero/> */}
      <NewHero/>
      <Gallery />
      <Features />
      <Why/>
      <Footer/>
    </div>
  );
};

export default Landing;
