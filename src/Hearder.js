import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="images">
        <div className="placeholder-image"></div>
      </div>
      <div className="header-overlay">
        <h1 className="header-title">Premium Granite & Stone</h1>
        <p className="header-subtitle">Transform Your Space with Natural Beauty</p>
      </div>
      <div className="button">
        <button><span>Shop now</span></button>
      </div>
    </header>
  );
};

export default Header;
