import React from 'react';
import './DiscountCard.css';
import createPlaceholderDataUrl from './images/placeholder-image';

const imageSrc = createPlaceholderDataUrl(400, 400, 'Granite');
const imageSrc1 = createPlaceholderDataUrl(400, 400, 'Marble');

const PromoCard = ({ title, description, discount, imageSrc, bgColor }) => (
  <div className={`promo-card ${bgColor}`}>
    <div className="promo-content">
      <div className="promo-info">
        <p className="discount">Upto {discount}% Off</p>
        <h2 className="title">{title}</h2>
        <p className="description">{description}</p>
        <button className="show-now-btn">
          SHOW NOW
        </button>
      </div>
      <div className="promo-image">
        <img 
          src={imageSrc} 
          alt={title} 
        />
      </div>
    </div>
  </div>
);

const DiscountCard = () => {
  const promoItems = [
    {
      title: "Premium Granite Countertops",
      description: "Durable and elegant granite surfaces perfect for kitchens and bathrooms.",
      discount: 25,
      bgColor: "pink-bg",
      imageSrc: imageSrc
    },
    {
      title: "Luxury Marble Flooring",
      description: "Timeless marble tiles that add sophistication to any space.",
      discount: 25,
      bgColor: "blue-bg",
      imageSrc: imageSrc1
    }
  ];

  return (
    <div className="promo-section">
      {promoItems.map((item, index) => (
        <PromoCard key={index} {...item} />
      ))}
    </div>
  );
};

export default DiscountCard;