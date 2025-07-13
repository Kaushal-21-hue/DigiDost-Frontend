import React from 'react';
import { Mic } from 'lucide-react';

const VoiceCommandsPage = ({ isListening, startListening }) => {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-blue-700 text-white p-6">
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Mic className="w-6 h-6" />
              Voice Commands
            </h1>
            <p className="text-blue-100 mt-1">Press the button below to start speaking a command.</p>
          </div>

          <div className="p-6 flex justify-center">
            <button
              onClick={startListening}
              className={`flex items-center space-x-3 px-8 py-4 rounded-lg font-semibold transition-colors ${isListening
                ? 'bg-red-500 text-white'
                : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
            >
              <Mic className="w-5 h-5" />
              <span>{isListening ? 'Stop Listening' : 'Start Listening'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceCommandsPage;
