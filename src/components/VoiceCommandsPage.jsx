import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';

const VoiceCommandsPage = () => {
  const [isListening, setIsListening] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [commandResponse, setCommandResponse] = useState('');
  const recognitionRef = useRef(null);

  // Initialize SpeechRecognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech Recognition is not supported in your browser.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      handleCommand(transcript);
    };

    recognition.onerror = (event) => {
      setStatusMessage('Error: ' + event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
  }, []);

  const handleCommand = (text) => {
    const command = text.toLowerCase();
    let response = '';

    if (command.includes('open bill') || command.includes('bill payment')) {
      response = 'Redirecting to Bill Payments page.';
    } else if (command.includes('doctor')) {
      response = 'Opening Doctor Bookings.';
    } else if (command.includes('pension')) {
      response = 'Checking Pension Status.';
    } else {
      response = `You said: "${text}"`;
    }

    setCommandResponse(response);
    setStatusMessage('');
  };

  const handleVoiceToggle = () => {
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      setStatusMessage('Voice recording stopped.');
    } else {
      recognitionRef.current.start();
      setIsListening(true);
      setStatusMessage('Listening... Speak now');
      setCommandResponse('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-blue-700 text-white p-6">
            <Volume2 className="w-6 h-6" />
            <h1 className="text-2xl font-bold flex items-center gap-2">Voice Commands</h1>
            <p className="text-blue-100-mt-1">
              Tap the button below to start or stop listening for voice commands.
            </p>
          </div>

          <div className="p-6 flex justify-center">

            <button
              onClick={handleVoiceToggle}
              className={`flex items-center gap-3 px-6 py-3 rounded-md text-white font-semibold text-lg shadow transition-all
              ${isListening ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'}`}
            >
              {isListening ? <MicOff size={24} /> : <Mic size={24} />}
              {isListening ? 'Stop Listening' : 'Start Listening'}
            </button>

            {statusMessage && (
              <div className="mt-4 p-3 bg-blue-50 text-blue-700 border border-blue-300 rounded-md text-sm">
                {statusMessage}
              </div>
            )}

            {commandResponse && (
              <div className="mt-4 p-3 bg-green-50 text-green-800 border border-green-400 rounded-md text-sm">
                {commandResponse}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceCommandsPage;
