import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Globe, CreditCard, CalendarDays, MousePointerClick, Settings } from 'lucide-react';

const HomePage = ({ t, selectLanguage, setCurrentPage }) => {
  const [isListening, setIsListening] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const startListening = () => {
    setIsListening(true);
    // Simulate voice recognition start
    setTimeout(() => {
      setIsListening(false);
    }, 3000);
  };

  const zoomIn = () => setZoomLevel(prev => Math.min(prev + 0.1, 2));
  const zoomOut = () => setZoomLevel(prev => Math.max(prev - 0.1, 0.5));

  return (
    <div
      style={{
        transform: `scale(${zoomLevel})`,
        transformOrigin: 'top center',
        transition: 'transform 0.3s ease-in-out'
      }}
      className="p-4"
    >
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-5xl font-extrabold text-purple-700 mb-4">DigiDost</h1>
        <p className="text-lg text-gray-600">{t.tagline}</p>
      </header>

      {/* Services Section */}
      <section className="bg-white p-8 rounded-xl shadow-lg max-w-5xl mx-auto mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">{t.services}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-purple-50 p-6 rounded-lg shadow flex items-center space-x-4">
            <CreditCard size={32} className="text-purple-600" />
            <div>
              <h3 className="text-xl font-semibold text-purple-700">{t.billPayment}</h3>
              <p className="text-sm text-gray-500">{t.billDesc}</p>
            </div>
          </div>
          <div className="bg-purple-50 p-6 rounded-lg shadow flex items-center space-x-4">
            <CalendarDays size={32} className="text-purple-600" />
            <div>
              <h3 className="text-xl font-semibold text-purple-700">{t.doctorBooking}</h3>
              <p className="text-sm text-gray-500">{t.doctorDesc}</p>
            </div>
          </div>
          <div className="bg-purple-50 p-6 rounded-lg shadow flex items-center space-x-4">
            <MousePointerClick size={32} className="text-purple-600" />
            <div>
              <h3 className="text-xl font-semibold text-purple-700">{t.voiceCommand}</h3>
              <p className="text-sm text-gray-500">{t.voiceDesc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="bg-white p-8 rounded-xl shadow-lg max-w-5xl mx-auto">
        <h3 className="text-3xl font-bold text-gray-800 mb-6">Quick Actions</h3>
        <div className="flex flex-wrap gap-6">
          <button
            onClick={startListening}
            className={`flex items-center space-x-3 px-8 py-4 rounded-lg font-semibold transition-colors ${isListening ? 'bg-red-500 text-white' : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
          >
            {isListening ? <MicOff size={24} /> : <Mic size={24} />}
            <span>{isListening ? t.stopListening : t.startListening}</span>
          </button>
          <button
            onClick={() => setCurrentPage('language')}
            className="flex items-center space-x-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold"
          >
            <Globe size={24} />
            <span>{selectLanguage}</span>
          </button>
        </div>
      </section>

      {/* Floating Zoom Controls */}
      <div className="fixed bottom-28 right-6 z-50 flex flex-col items-center gap-3">
        {/* Zoom Percentage Display */}
        <div className="bg-white text-gray-800 px-4 py-2 rounded-full shadow text-sm font-medium">
          {zoomLevel === 1
            ? '100%'
            : zoomLevel > 1
              ? `${Math.round(zoomLevel * 100)}%`
              : `-${Math.round((1 - zoomLevel) * 100)}%`}
        </div>

        {/* Zoom In Button */}
        <button
          onClick={zoomIn}
          className="p-4 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg flex items-center justify-center"
          title="Zoom In"
        >
          <span className="text-2xl font-bold">+</span>
        </button>

        {/* Zoom Out Button */}
        <button
          onClick={zoomOut}
          className="p-4 rounded-full bg-red-500 hover:bg-red-600 text-white shadow-lg flex items-center justify-center"
          title="Zoom Out"
        >
          <span className="text-2xl font-bold">−</span>
        </button>
      </div>


    </div>
  );
};

export default HomePage;
