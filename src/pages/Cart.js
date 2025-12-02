import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Cart() {
  const location = useLocation();
  const navigate = useNavigate();
  const cart = location.state?.cart || [];

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    navigate('/receipt', { state: { cart, total } });
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <div>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - ${item.price}
              </li>
            ))}
          </ul>
          <h3>Total: ${total}</h3>
          <button onClick={handleCheckout} style={{
            padding: '0.8rem 1.5rem',
            backgroundColor: '#ff69b4',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}>
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
