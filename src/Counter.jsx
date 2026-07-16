import React, { useState } from 'react';

export default function Counter() {
  // Declare a state variable named "count" initialized to 0
  const [count, setCount] = useState(0);

  return (
    <div style={{
      maxWidth: '250px',
      margin: '50px auto',
      padding: '30px',
      textAlign: 'center',
      borderRadius: '15px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
      fontFamily: 'system-ui, sans-serif',
      backgroundColor: '#f8f9fa'
    }}>
      <h3 style={{ margin: '0 0 10px 0', color: '#6c757d', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>
        Live Counter
      </h3>
      
      {/* Displays the current state value */}
      <h1 style={{ fontSize: '64px', margin: '10px 0', color: '#212529', fontWeight: '700' }}>
        {count}
      </h1>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px' }}>
        {/* Decrement Button */}
        <button 
          onClick={() => setCount(count - 1)}
          style={{
            padding: '12px 20px',
            fontSize: '18px',
            backgroundColor: '#dc3545',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            flex: 1
          }}
        >
          -
        </button>

        {/* Reset Button */}
        <button 
          onClick={() => setCount(0)}
          style={{
            padding: '12px 15px',
            fontSize: '14px',
            backgroundColor: '#6c757d',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Reset
        </button>

        {/* Increment Button */}
        <button 
          onClick={() => setCount(count + 1)}
          style={{
            padding: '12px 20px',
            fontSize: '18px',
            backgroundColor: '#198754',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            flex: 1
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}