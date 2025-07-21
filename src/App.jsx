import React, { useState, useCallback, useEffect } from 'react';
import Navigation from './components/Navigation';
import DigiDostHomepage from './components/DigiDostHomepage';
import BillPaymentsPage from './components/BillPaymentsPage';
import PensionStatusPage from './components/PensionStatusPage';
import DoctorBookingsPage from './components/DoctorBookingsPage';
import VoiceCommandsPage from './components/VoiceCommandsPage';
import LanguageSettingsPage from './components/LanguageSettingsPage';
import { CheckCircle, Mic, MicOff, XCircle } from 'react-feather'; // Added XCircle for error/close
import { translations } from './utils/translations';
import { useVoiceRecognition } from './hooks/useVoiceRecognition';

// Notification Component
const Notification = ({ message, type, onClose }) => {
  const bgColor = type === 'success' ? 'bg-accent-green-600' : 'bg-accent-red-600';
  const Icon = type === 'success' ? CheckCircle : XCircle; // Use XCircle for error

  return (
    <div className={`fixed bottom-4 left-1/2 -translate-x-1/2 p-4 rounded-lg shadow-xl text-white flex items-center space-x-3 z-50 animate-fade-in-up ${bgColor} glass-effect`}>
      <Icon size={24} />
      <span>{message}</span>
      <button onClick={onClose} className="ml-2 font-bold focus:outline-none focus:ring-2 focus:ring-white rounded-full p-1 -mr-2">X</button>
    </div>
  );
};

// Floating Microphone Button
const FloatingMicButton = ({ isListening, startListening, stopListening, t }) => {
  return (
    <button
      onClick={isListening ? stopListening : startListening}
      className={`fixed bottom-16 right-6 p-5 rounded-full shadow-2xl transition-all duration-300 transform 
                  ${isListening ? 'bg-accent-red-600 animate-pulse' : 'bg-primary-600 hover:scale-110'} text-white z-40
                  ${isListening ? 'border-4 border-red-300' : 'border-4 border-primary-300'}`}
      aria-label={isListening ? t.stopListening : t.startListening}
      title={isListening ? t.stopListening : t.startListening}
    >
      {isListening ? <MicOff size={36} /> : <Mic size={36} />}
    </button>
  );
};


function DigiDost() {
  const [currentPage, setCurrentPage] = useState('home');
  const [notification, setNotification] = useState(null);
  const { isListening, startListening, transcript, stopListening, resetTranscript } = useVoiceRecognition();
  const [language, setLanguage] = useState('en');

  const t = translations[language] || translations.en;

  // Function to show notifications
  const showNotification = useCallback((message, type = 'success') => {
    setNotification({ message, type });
    const timer = setTimeout(() => {
      setNotification(null);
    }, 5000); // Notification disappears after 5 seconds
    return () => clearTimeout(timer); // Cleanup on unmount
  }, []);

  // Centralized voice command processing
  const handleVoiceCommand = useCallback((command) => {
    command = command.toLowerCase();
    console.log("Processing voice command:", command);

    if (command.includes(t.home.toLowerCase())) {
      setCurrentPage('home');
      showNotification(t.voiceCommandSuccessHome, 'success');
    } else if (command.includes(t.billPayments.toLowerCase()) || command.includes('pay bill')) {
      setCurrentPage('bills');
      showNotification(t.voiceCommandSuccessBills, 'success');
    } else if (command.includes(t.pensionStatus.toLowerCase()) || command.includes('check pension')) {
      setCurrentPage('pension');
      showNotification(t.voiceCommandSuccessPension, 'success');
    } else if (command.includes(t.doctorBookings.toLowerCase()) || command.includes('book doctor')) {
      setCurrentPage('doctor');
      showNotification(t.voiceCommandSuccessDoctor, 'success');
    } else if (command.includes(t.voiceCommands.toLowerCase()) || command.includes('voice settings')) {
      setCurrentPage('voice');
      showNotification(t.voiceCommandSuccessVoice, 'success');
    } else if (command.includes(t.languageSettings.toLowerCase()) || command.includes('change language')) {
      setCurrentPage('language');
      showNotification(t.voiceCommandSuccessLanguage, 'success');
    } else if (command.includes('hello digidost')) {
      showNotification(t.voiceCommandWelcome, 'success');
    } else {
      showNotification(t.voiceCommandNotFound + `: "${transcript}"`, 'error');
    }
    resetTranscript(); // Clear transcript after processing
  }, [t, showNotification, resetTranscript, transcript]); // Added transcript to dependencies to ensure latest value

  // Effect to process transcript when it changes and listening stops
  useEffect(() => {
    if (transcript && !isListening) { // Process only when a transcript is available and listening has stopped
      handleVoiceCommand(transcript);
    }
  }, [transcript, isListening, handleVoiceCommand]);


  const renderContent = () => {
    return (
      <div className="animate-fade-in-section"> {/* Apply fade-in to main content */}
        {(() => {
          switch (currentPage) {
            case 'home':
              return <DigiDostHomepage setCurrentPage={setCurrentPage} t={t} showNotification={showNotification} />;
            case 'bills':
              return <BillPaymentsPage t={t} showNotification={showNotification} />;
            case 'pension':
              return <PensionStatusPage t={t} showNotification={showNotification} />;
            case 'doctor':
              return <DoctorBookingsPage t={t} showNotification={showNotification} />;
            case 'voice':
              return <VoiceCommandsPage isListening={isListening} startListening={startListening} transcript={transcript} stopListening={stopListening} t={t} />;
            case 'language':
              return <LanguageSettingsPage language={language} setLanguage={setLanguage} t={t} showNotification={showNotification} />;
            default:
              return <DigiDostHomepage setCurrentPage={setCurrentPage} t={t} showNotification={showNotification} />;
          }
        })()}
      </div>
    );
  };

  return (
    <div className="relative bg-background-light min-h-screen"> {/* Ensure overall background */}
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} language={language} setLanguage={setLanguage} t={t} />
      {renderContent()}
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
      <FloatingMicButton
        isListening={isListening}
        startListening={startListening}
        stopListening={stopListening}
        t={t}
      />
    </div>
  );
}

export default DigiDost;