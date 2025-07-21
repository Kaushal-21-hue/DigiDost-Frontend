import React from 'react';
import { Mic, MicOff } from 'react-feather';

const VoiceCommandsPage = ({ isListening, startListening, stopListening, transcript, t }) => {
  return (
    <div className="min-h-screen bg-background-light py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="senior-card p-0 overflow-hidden"> {/* senior-card with no padding here */}
          {/* Header */}
          <div className="section-header-gradient bg-gradient-to-r from-accent-blue-600 to-primary-700"> {/* New gradient */}
            <h1 className="text-2xl font-bold flex items-center gap-2">
              {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
              {t.voiceCommands}
            </h1>
            <p className="text-accent-blue-100 mt-1">
              {t.voiceCommandPageDescription}
            </p>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4 text-center">
            <p className="text-lg text-text-dark">
              {t.currentStatus}: <span className="font-semibold">{isListening ? t.listening : t.notListening}</span>
            </p>
            <button
              onClick={isListening ? stopListening : startListening}
              className={`senior-button
                ${isListening
                  ? 'bg-accent-red-600 text-white hover:bg-accent-red-700'
                  : 'bg-accent-green-600 text-white hover:bg-accent-green-700'
                }`}
            >
              {isListening ? t.stopListening : t.startListening}
            </button>

            <div className="mt-6 p-4 bg-primary-50 rounded-md border border-primary-100 shadow-sm"> {/* Light primary bg, border */}
              <h3 className="text-xl font-semibold mb-2 text-text-dark">{t.lastHeard}:</h3>
              <p className="text-text-medium italic">{transcript || t.nothingHeardYet}</p>
            </div>

            <div className="mt-8">
              <h3 className="text-2xl font-bold mb-4 text-text-dark">{t.trySaying}</h3>
              <ul className="list-disc list-inside text-left mx-auto max-w-md space-y-2 text-text-medium">
                <li>{t.voiceExample1}</li>
                <li>{t.voiceExample2}</li>
                <li>{t.voiceExample3}</li>
                <li>{t.voiceExample4}</li>
                <li>{t.voiceExample5}</li>
                <li>{t.voiceExample6}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceCommandsPage;