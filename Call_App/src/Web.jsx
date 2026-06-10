import React, { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Web = () => {
  const [value, setValue] = useState('');
  const navigate = useNavigate();

  const handleJoinRoom = useCallback(() => {
    if (value) {
      navigate(`/room/${value}`);
    }
  }, [navigate, value]);

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #1e3c72, #2a5298)',
      }}
    >
      <div
        style={{
          width: '400px',
          padding: '40px',
          background: '#fff',
          borderRadius: '15px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            marginBottom: '10px',
            color: '#333',
          }}
        >
          Join Meeting Room
        </h1>

        <p
          style={{
            marginBottom: '25px',
            color: '#666',
          }}
        >
          Enter your Room ID to continue
        </p>

        <input
  type="text"
  placeholder="Enter Room ID"
  value={value}
  onChange={(e) => setValue(e.target.value)}
  style={{
    width: '100%',
    padding: '12px',
    border: '2px solid #ddd',
    borderRadius: '8px',
    outline: 'none',
    fontSize: '16px',
    marginBottom: '20px',
    color: 'black',          // Add this
    backgroundColor: 'white' // Add this
  }}
/>

        <button
          onClick={handleJoinRoom}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          Join Room
        </button>
      </div>
    </div>
  );
};

export default Web;