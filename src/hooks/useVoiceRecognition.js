// hooks/useVoiceRecognition.js

import { useState, useEffect, useRef } from 'react';

const useVoiceRecognition = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Check for Web Speech API compatibility
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();

      recognitionRef.current.continuous = false; // Listen for a single utterance
      recognitionRef.current.interimResults = false; // Only return final results
      recognitionRef.current.lang = 'en-IN'; // Set default language to Indian English

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setTranscript(''); // Clear previous transcript on start
        console.log("Voice recognition started.");
      };

      recognitionRef.current.onresult = (event) => {
        const currentTranscript = event.results[0][0].transcript;
        setTranscript(currentTranscript);
        console.log("Transcript:", currentTranscript);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        console.log("Voice recognition ended.");
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        setTranscript(`Error: ${event.error}`);
      };

    } else {
      console.warn("Web Speech API not supported in this browser.");
      // Optionally provide a fallback or disable voice features
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setTranscript(''); // Clear transcript before new listening session
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  };

  const resetTranscript = () => {
    setTranscript('');
  };

  return { isListening, startListening, stopListening, transcript, resetTranscript };
};

export { useVoiceRecognition };