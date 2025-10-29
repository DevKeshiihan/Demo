import React from 'react';
import '../AboutUs.css';

function AboutUS() {
  return (
    <div className="about-us-page">
      <div className="about-container">
        <h1>About RK IMPEX</h1>
        <div className="about-content">
          <section className="about-section">
            <h2>Our Story</h2>
            <p>
              RK IMPEX is a leading provider of premium granite, marble, and stone products. 
              With years of experience in the industry, we specialize in delivering high-quality 
              materials for countertops, flooring, and decorative applications.
            </p>
          </section>
          
          <section className="about-section">
            <h2>Our Mission</h2>
            <p>
              To provide our customers with the finest natural stone products, exceptional service, 
              and expert guidance for all their residential and commercial projects.
            </p>
          </section>
          
          <section className="about-section">
            <h2>Why Choose Us</h2>
            <ul>
              <li>Premium quality granite, marble, and stone products</li>
              <li>Expert consultation and design assistance</li>
              <li>Competitive pricing and transparent quotations</li>
              <li>Professional installation services</li>
              <li>Comprehensive maintenance support</li>
              <li>Wide selection of colors and patterns</li>
            </ul>
          </section>
          
          <section className="about-section">
            <h2>Our Products</h2>
            <p>
              We offer an extensive range of natural stone products including:
            </p>
            <ul>
              <li><strong>Granite:</strong> Durable and elegant for countertops and flooring</li>
              <li><strong>Marble:</strong> Luxurious and timeless for premium applications</li>
              <li><strong>Quartz:</strong> Low-maintenance and versatile for modern spaces</li>
              <li><strong>Outdoor Stone:</strong> Weather-resistant options for exterior use</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default AboutUS;
