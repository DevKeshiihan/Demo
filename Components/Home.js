import React from 'react';
import Header from '../Hearder';
import HeroSection from '../HeroSection';
import Slideshow from '../Slideshow';
import Testimonials from '../Testimonials ';
import AboutUs from '../AboutUs';
import WhyChooseUs from '../WhyChooseUs';
import DiscountCard from '../DiscountCard';

function Home() {
  return (
    <div className="home-page">
      <Header />
      <DiscountCard />
      <HeroSection />
      <WhyChooseUs />
      <Testimonials />
      <AboutUs />
      <Slideshow />
    </div>
  );
}

export default Home;
