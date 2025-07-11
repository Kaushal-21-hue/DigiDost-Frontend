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
        return <DigiDostHomepage setCurrentPage={setCurrentPage} />;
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
        return <DigiDostHomepage setCurrentPage={setCurrentPage} />;
    }
  };
  return (
    <div>
      <Navigation setCurrentPage={setCurrentPage} />
      {renderContent()}
      {notification && <div>{notification}</div>}
    </div>
  );
}

export default DigiDost;
