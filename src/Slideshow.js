import React from 'react';
import './Slideshow.css';
import createPlaceholderDataUrl from './images/placeholder-image';

const Slideshow = () => {
  const logos = [
    createPlaceholderDataUrl(200, 200, 'Granite Co'),
    createPlaceholderDataUrl(200, 200, 'Stone Plus'),
    createPlaceholderDataUrl(200, 200, 'Marble Pro'),
    createPlaceholderDataUrl(200, 200, 'Rock Solid')
  ];

  return (
    <div className="slideshow-container">
      {/* Heading */}
      <h2 className="slideshow-heading">Featured Brands</h2>

      {/* Slideshow */}
      <div className="slideshow">
        <div className="slideshow-track">
          {logos.map((logo, index) => (
            <div className="slideshow-item" key={index}>
              <img src={logo} alt={`Logo ${index + 1}`} className="slideshow-image" />
            </div>
          ))}

          {/* Duplicate images for smooth scrolling */}
          {logos.map((icon, index) => (
            <div className="slideshow-item" key={`duplicate-${index}`}>
              <img src={icon} alt={`Logo Duplicate ${index + 1}`} className="slideshow-image" />
            </div>
          ))}

          
        </div>
      </div>
    </div>
  );
};

export default Slideshow;
