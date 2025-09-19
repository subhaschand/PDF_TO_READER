import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();
  const [selectedVoice, setSelectedVoice] = useState(null); // 'male' or 'female'
  const [error, setError] = useState('');

  const handleStart = () => {
    if (!selectedVoice) {
      setError('Please select a voice to continue.');
      return;
    }
    // Navigate to the upload page, passing the voice choice
    navigate('/upload', { state: { voice: selectedVoice } });
  };

  return (
    <div className="container home-page">
      <h1>PDF to Audio Reader</h1>
      <p>Upload your PDF and listen to it being read aloud.</p>
      
      <div className="voice-selection">
        <h3>Choose a Voice</h3>
        <div className="voice-options">
          <button 
            className={`voice-btn ${selectedVoice === 'female' ? 'active' : ''}`}
            onClick={() => {
              setSelectedVoice('female');
              setError('');
            }}
          >
            Female Voice 👩
          </button>
          <button 
            className={`voice-btn ${selectedVoice === 'male' ? 'active' : ''}`}
            onClick={() => {
              setSelectedVoice('male');
              setError('');
            }}
          >
            Male Voice 👨
          </button>
        </div>
      </div>
      
      {error && <p className="error" style={{marginTop: '15px'}}>{error}</p>}

      <button onClick={handleStart} style={{marginTop: '20px'}}>
        Get Started
      </button>
    </div>
  );
}

export default HomePage;