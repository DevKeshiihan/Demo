import React, { useEffect, useRef, useState } from "react";
import "./AboutUs.css";
import createPlaceholderDataUrl from "./images/placeholder-image";

const img = createPlaceholderDataUrl(600, 600, 'Granite');



const AboutUs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const imageRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    const currentRef = imageRef.current; // Store ref in a variable

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <div className="about-section">
      <div className="about-content">
        <div className={`about-image-container ${isVisible ? "visible" : ""}`} ref={imageRef}>
          <img src={img} alt="Football Haven" className="about-image" />
        </div>
        <div className="about-text-container">
          <h2 className="about-heading">About Us</h2>
          <p className="about-text">
            At our granite company, we are passionate about delivering the finest natural stone products for homes and businesses. Our mission is to transform spaces with premium granite, marble, and stone that combines beauty with durability. Whether you're looking for elegant countertops, stunning flooring, or custom stone work, we've got you covered.
          </p>
          <p className="about-text">
            With over 25 years of experience, our team is dedicated to providing an exceptional customer experience. We believe in quality craftsmanship, innovation, and the timeless beauty of natural stone.
          </p>
          <button className="read-more-button" onClick={() => window.open("/about-more", "_blank")}>
            Read More
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
