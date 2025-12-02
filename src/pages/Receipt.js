import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Receipt() {
  const location = useLocation();
  const navigate = useNavigate();
  const cart = location.state?.cart || [];
  const total = location.state?.total || 0;

  const handleBackHome = () => {
    navigate('/');
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Receipt</h2>
      {cart.length === 0 ? (
        <p>No items purchased.</p>
      ) : (
        <div>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - ${item.price}
              </li>
            ))}
          </ul>
          <h3>Total Paid: ${total}</h3>
          <p>Thank you for shopping at MBlooms! 🌸</p>
        </div>
      )}
      <button onClick={handleBackHome} style={{
        padding: '0.8rem 1.5rem',
        backgroundColor: '#ff69b4',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        cursor: 'pointer',
        fontWeight: 'bold',
        marginTop: '1rem'
      }}>
        Back to Home
      </button>
    </div>
  );
}

export default Receipt;
