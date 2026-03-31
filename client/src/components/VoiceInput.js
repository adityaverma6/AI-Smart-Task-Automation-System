import React, { useState } from 'react';

const VoiceInput = ({ setText }) => {
  const [isListening, setIsListening] = useState(false);

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition.");
      return;
    }
    
    const recognition = new SpeechRecognition();
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setText(text);
    };

    recognition.start();
  };

  return (
    <button 
      className={`voice-btn ${isListening ? 'listening' : ''}`} 
      onClick={startListening}
      type="button"
      title="Speak to type"
    >
      {isListening ? '🛑' : '🎤'} 
    </button>
  );
};

export default VoiceInput;