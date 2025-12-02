import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Gallery.css';

function Gallery() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  const images = [
    { filename: 'pink.jpg', name: 'Pink Flowers', price: 10 },
    { filename: 'triple.jpg', name: 'Triple Arrangement', price: 15 },
    { filename: 'solo.jpg', name: 'Solo Flower', price: 8 },
    { filename: 'sunflower.jpg', name: 'Sunflower', price: 12 },
    { filename: 'sunsolo.jpg', name: 'Sun Solo', price: 9 },
    { filename: 'sunsolo1.jpg', name: 'Sun Solo 1', price: 11 },
  ];

  const addToCart = (item) => {
    setCart([...cart, item]);
    alert(`${item.name} added to cart!`);
  };

  const goToCart = () => {
    navigate('/cart', { state: { cart } });
  };

  return (
    <div className="gallery-container">
      <div className="gallery">
        {images.map((img, index) => (
          <div key={index} className="gallery-item">
            <img src={require(`../photos/${img.filename}`)} alt={img.name} />
            <h4>{img.name}</h4>
            <p>${img.price}</p>
            <button onClick={() => addToCart(img)}>Add to Cart</button>
          </div>
        ))}
      </div>
      <button onClick={goToCart} className="cart-button">Go to Cart ({cart.length})</button>
    </div>
  );
}

export default Gallery;
