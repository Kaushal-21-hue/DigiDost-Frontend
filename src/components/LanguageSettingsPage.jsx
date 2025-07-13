import React, { useState } from 'react';
import { Globe } from 'lucide-react';

const languages = [
  'English', 'Hindi (हिंदी)', 'Bengali (বাংলা)', 'Marathi (मराठी)',
  'Tamil (தமிழ்)', 'Telugu (తెలుగు)', 'Gujarati (ગુજરાતી)', 'Kannada (ಕನ್ನಡ)',
];

const LanguageSettingsPage = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Globe className="w-6 h-6" />
              Select Language
            </h1>
            <p className="text-blue-100 mt-1">
              Choose your preferred language for the DigiDost app.
            </p>
          </div>

          {/* Language Buttons */}
          <div className="p-6 grid grid-cols-2 sm:grid-cols-2 gap-4">
            {languages.map((lang, index) => (
              <button
                key={index}
                onClick={() => setSelectedLanguage(lang)}
                className={`py-2 px-4 rounded font-medium text-center transition-all
                  ${selectedLanguage === lang
                    ? 'bg-blue-100 text-blue-800 border-2 border-blue-600 ring-1 ring-blue-300'
                    : 'bg-gray-100 text-gray-800 hover:bg-blue-50'
                  }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageSettingsPage;
