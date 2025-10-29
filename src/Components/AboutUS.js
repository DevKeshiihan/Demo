import React from 'react';
import '../AboutUs.css';

function AboutUS() {
  return (
    <div className="about-us-page">
      <div className="about-hero">
        <h1>About Our Granite Company</h1>
        <p>Excellence in Stone Since 1995</p>
      </div>
      
      <div className="about-content">
        <section className="about-section">
          <h2>Our Story</h2>
          <p>
            For over 25 years, we've been providing premium granite, marble, and stone 
            products to homeowners and businesses. Our commitment to quality and customer 
            satisfaction has made us a trusted name in the industry.
          </p>
        </section>

        <section className="about-section">
          <h2>What We Offer</h2>
          <ul>
            <li>Premium Granite Countertops</li>
            <li>Marble & Quartz Surfaces</li>
            <li>Natural Stone Flooring</li>
            <li>Custom Fabrication</li>
            <li>Professional Installation</li>
            <li>Maintenance & Care Services</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Why Choose Us</h2>
          <p>
            We combine decades of expertise with the latest technology to deliver 
            exceptional results. Our team of skilled craftsmen ensures every project 
            meets the highest standards of quality and beauty.
          </p>
        </section>
      </div>
    </div>
  );
}

export default AboutUS;
