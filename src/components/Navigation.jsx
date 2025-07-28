import React from 'react';
import { User, Home, CreditCard, DollarSign, Calendar, Mic, Globe } from 'react-feather';
import { translations } from '../utils/translations';

const Navigation = ({ currentPage, setCurrentPage, language, setLanguage, t }) => {
  return (
    <nav className="bg-primary-700 text-white p-6 shadow-lg"> {/* Darker primary for nav */}
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="bg-primary-100 text-primary-700 p-3 rounded-full shadow-md"> {/* Light primary bg, dark primary text */}
            <User size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold">{t.title}</h1> {/* Increased font size */}
            <p className="text-base text-primary-200">{t.subtitle}</p> {/* Lighter primary text */}
          </div>
        </div>

        <div className="flex gap-4 mt-6 md:mt-0">
          {[
            { key: 'home', icon: Home, label: t.home },
            { key: 'bills', icon: CreditCard, label: t.billPayments },
            { key: 'pension', icon: DollarSign, label: t.pensionStatus },
            { key: 'doctor', icon: Calendar, label: t.doctorBookings },
            { key: 'voice', icon: Mic, label: t.voiceCommands },
            { key: 'language', icon: Globe, label: t.languageSettings },
            { key: 'login', icon: User, label: t.login }
          ].map(({ key, icon: Icon, label }) => (
            <button
              key={key}
              onClick={() => setCurrentPage(key)}
              className={`flex items-center space-x-3 px-6 py-3 rounded-lg text-base font-medium transition-colors senior-button
                ${currentPage === key
                  ? 'bg-primary-800 text-white shadow-xl' // Active state: darker primary, stronger shadow
                  : 'bg-primary-600 hover:bg-primary-500 text-white' // Inactive: primary color, hover to lighter primary
                }`}
            >
              <Icon size={24} />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;