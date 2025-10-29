import React, { useState } from 'react';
import './Store.css';

function Store() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const products = [
    {
      id: 1,
      name: 'Black Galaxy Granite',
      category: 'granite',
      price: '$65/sq ft',
      image: 'https://via.placeholder.com/300x200/1a1a1a/ffffff?text=Black+Galaxy',
      description: 'Premium black granite with golden speckles, perfect for countertops'
    },
    {
      id: 2,
      name: 'Carrara Marble',
      category: 'marble',
      price: '$85/sq ft',
      image: 'https://via.placeholder.com/300x200/f5f5f5/333333?text=Carrara+Marble',
      description: 'Classic white marble with grey veining, ideal for luxury spaces'
    },
    {
      id: 3,
      name: 'Steel Grey Granite',
      category: 'granite',
      price: '$55/sq ft',
      image: 'https://via.placeholder.com/300x200/808080/ffffff?text=Steel+Grey',
      description: 'Durable grey granite, weather-resistant for outdoor use'
    },
    {
      id: 4,
      name: 'Kashmir White Granite',
      category: 'granite',
      price: '$70/sq ft',
      image: 'https://via.placeholder.com/300x200/e8e8e8/333333?text=Kashmir+White',
      description: 'Elegant white granite with burgundy and grey flecks'
    },
    {
      id: 5,
      name: 'Calacatta Marble',
      category: 'marble',
      price: '$95/sq ft',
      image: 'https://via.placeholder.com/300x200/ffffff/666666?text=Calacatta',
      description: 'Luxurious white marble with bold grey veining'
    },
    {
      id: 6,
      name: 'Absolute Black Granite',
      category: 'granite',
      price: '$60/sq ft',
      image: 'https://via.placeholder.com/300x200/000000/ffffff?text=Absolute+Black',
      description: 'Pure black granite, perfect for modern kitchens'
    },
    {
      id: 7,
      name: 'Emperador Marble',
      category: 'marble',
      price: '$80/sq ft',
      image: 'https://via.placeholder.com/300x200/8b4513/ffffff?text=Emperador',
      description: 'Rich brown marble with white veining'
    },
    {
      id: 8,
      name: 'Tan Brown Granite',
      category: 'granite',
      price: '$58/sq ft',
      image: 'https://via.placeholder.com/300x200/8b7355/ffffff?text=Tan+Brown',
      description: 'Warm brown granite with black and grey flecks'
    },
    {
      id: 9,
      name: 'Travertine Stone',
      category: 'stone',
      price: '$45/sq ft',
      image: 'https://via.placeholder.com/300x200/d2b48c/333333?text=Travertine',
      description: 'Natural stone with unique texture, great for flooring'
    }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="store-page">
      <div className="store-container">
        <h1>Our Product Catalog</h1>
        <p className="store-intro">
          Explore our premium collection of granite, marble, and stone products
        </p>
        
        <div className="category-filter">
          <button 
            className={selectedCategory === 'all' ? 'active' : ''}
            onClick={() => setSelectedCategory('all')}
          >
            All Products
          </button>
          <button 
            className={selectedCategory === 'granite' ? 'active' : ''}
            onClick={() => setSelectedCategory('granite')}
          >
            Granite
          </button>
          <button 
            className={selectedCategory === 'marble' ? 'active' : ''}
            onClick={() => setSelectedCategory('marble')}
          >
            Marble
          </button>
          <button 
            className={selectedCategory === 'stone' ? 'active' : ''}
            onClick={() => setSelectedCategory('stone')}
          >
            Stone
          </button>
        </div>
        
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                  <span className="product-price">{product.price}</span>
                  <button className="inquire-btn">Inquire Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Store;
