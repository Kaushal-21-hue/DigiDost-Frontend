import React from 'react';
import { Globe } from 'lucide-react';
import { languages } from '../utils/translations';

const LanguageSettingsPage = ({ language, setLanguage, t, showNotification }) => {
  const handleLanguageChange = (code, name) => {
    setLanguage(code);
    showNotification(`${t.languageChangedTo} ${name}`, 'success');
  };

  return (
    <div className="min-h-screen bg-background-light py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="senior-card p-0 overflow-hidden"> {/* senior-card with no padding here */}
          {/* Header */}
          <div className="section-header-gradient bg-gradient-to-r from-accent-blue-600 to-primary-700"> {/* New gradient */}
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Globe className="w-6 h-6" />
              {t.selectLanguage}
            </h1>
            <p className="text-accent-blue-100 mt-1">
              {t.selectLanguageMsg}
            </p>
          </div>

          {/* Language Buttons */}
          <div className="p-6 grid grid-cols-2 sm:grid-cols-2 gap-4">
            {languages.map(({ code, name }, index) => (
              <button
                key={index}
                onClick={() => handleLanguageChange(code, name)}
                className={`senior-button
                  ${language === code
                    ? 'bg-primary-100 text-primary-800 border-2 border-primary-600 ring-2 ring-primary-300 shadow-lg' // Active state: light primary bg, dark primary text, strong border/ring
                    : 'bg-background-light text-text-dark hover:bg-primary-50 hover:border-primary-200 border-2 border-border-light' // Inactive: white bg, dark text, hover to light primary
                  }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageSettingsPage;