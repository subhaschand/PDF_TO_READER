import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function ReaderPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const text = location.state?.text;
  const voicePreference = location.state?.voice; // 'male' or 'female'

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState(-1);
  const [voices, setVoices] = useState([]);
  const utteranceRef = useRef(null);

  // Load available voices when the component mounts
  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      if (availableVoices.length > 0) {
        setVoices(availableVoices);
      }
    };
    // Voices may load asynchronously
    window.speechSynthesis.onvoiceschanged = loadVoices;
    loadVoices(); // Initial attempt
  }, []);

  useEffect(() => {
    if (!text) {
      navigate('/upload');
    }
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [text, navigate]);
  
  const words = text ? text.split(/\s+/) : [];

  const handlePlay = () => {
    if (isSpeaking || voices.length === 0) return;

    const utterance = new SpeechSynthesisUtterance(text);
    
    // --- VOICE SELECTION LOGIC ---
    // Find a voice that matches the user's preference
    const selectedVoice = voices.find(voice => {
        const name = voice.name.toLowerCase();
        const lang = voice.lang.toLowerCase();
        
        if (voicePreference === 'male') {
            return lang.includes('en') && (name.includes('male') || name.includes('david') || name.includes('mark') || name.includes('alex'));
        }
        if (voicePreference === 'female') {
            return lang.includes('en') && (name.includes('female') || name.includes('zira') || name.includes('samantha') || name.includes('susan'));
        }
        return false; // Should not happen
    });
    
    // Use the found voice, or default to the first available English voice
    utterance.voice = selectedVoice || voices.find(v => v.lang.includes('en'));
    // --- END OF VOICE LOGIC ---
    
    utteranceRef.current = utterance;

    utterance.onboundary = (event) => {
      const charIndex = event.charIndex;
      let wordIndex = -1;
      let accumulatedLength = 0;
      words.forEach((word, index) => {
        if (charIndex >= accumulatedLength && charIndex < accumulatedLength + word.length) {
          wordIndex = index;
        }
        accumulatedLength += word.length + 1;
      });
      setCurrentWordIndex(wordIndex);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setCurrentWordIndex(-1);
    };

    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setCurrentWordIndex(-1);
  };
  
  const handleRestart = () => {
    handleStop();
    setTimeout(() => {
      handlePlay();
    }, 100);
  };

  if (!text) {
    return <p>Loading text or no text provided...</p>;
  }

  return (
    <div className="container reader-page">
        <h2>Reader</h2>
        <div className="controls">
            <button onClick={handlePlay} disabled={isSpeaking || voices.length === 0}>
              {voices.length === 0 ? 'Loading Voices...' : 'Play'}
            </button>
            <button onClick={handleStop} disabled={!isSpeaking}>Stop</button>
            <button onClick={handleRestart}>Restart</button>
        </div>
        <div className="text-display">
            {words.map((word, index) => (
                <span key={index} className={index === currentWordIndex ? 'highlight' : ''}>
                    {word}{' '}
                </span>
            ))}
        </div>
    </div>
  );
}

export default ReaderPage;