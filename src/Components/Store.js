import React from 'react';
import AllProducts from '../AllProducts';
import './Store.css';

function Store() {
  return (
    <div className="store-page">
      <div className="store-hero">
        <h1>Our Products</h1>
        <p>Explore our premium collection of granite, marble, and stone</p>
      </div>
      
      <div className="store-content">
        <AllProducts />
      </div>
    </div>
  );
}

export default Store;
