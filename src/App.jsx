//import React from 'react';
//import Navigation from './components/Navigation';
//import HomePage from './components/HomePage';
// import BillPaymentsPage from './components/BillPaymentsPage';
// import PensionStatusPage from './components/PensionStatusPage';
// import DoctorBookingsPage from './components/DoctorBookingsPage';
// import VoiceCommandsPage from './components/VoiceCommandsPage';
// import LanguageSettingsPage from './components/LanguageSettingsPage';
// import { CheckCircle, Mic } from 'react-feather';

import React, { useState } from 'react';
import Navigation from './components/Navigation';
import DigiDostHomepage from './components/DigiDostHomepage';
import BillPaymentsPage from './components/BillPaymentsPage';
import PensionStatusPage from './components/PensionStatusPage';
import DoctorBookingsPage from './components/DoctorBookingsPage';
import VoiceCommandsPage from './components/VoiceCommandsPage';
import LanguageSettingsPage from './components/LanguageSettingsPage';
import { CheckCircle, Mic } from 'react-feather';
import { translations } from './utils/translations';
import { useVoiceRecognition } from './hooks/useVoiceRecognition';

function DigiDost() {
  const [currentPage, setCurrentPage] = useState('home');
  const [notification, setNotification] = useState(null);
  const { isListening, startListening } = useVoiceRecognition();
  const t = translations;

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return <DigiDostHomepage />;
      case 'bills':
        return <BillPaymentsPage />;
      case 'pension':
        return <PensionStatusPage />;
      case 'doctor':
        return <DoctorBookingsPage />;
      case 'voice':
        return <VoiceCommandsPage />;
      case 'language':
        return <LanguageSettingsPage />;
      default:
        return <DigiDostHomepage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <main className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        {renderContent()}
      </main>

      {/* Notification */}
      {notification && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          <div className="flex items-center space-x-2">
            <CheckCircle size={20} />
            <span>{notification}</span>
          </div>
        </div>
      )}

      {/* Voice indicator */}
      {isListening && (
        <div className="fixed bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          <div className="flex items-center space-x-2">
            <Mic size={20} />
            <span>{t.listening}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default DigiDost;
