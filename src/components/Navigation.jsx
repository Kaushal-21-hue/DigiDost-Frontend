import React from 'react';
import { User, Home, CreditCard, DollarSign, Calendar, Mic, Globe } from 'react-feather';
import { translations } from '../utils/translations';

const Navigation = ({ currentPage, setCurrentPage }) => {
  const t = translations.en;

  return (
    <nav className="bg-blue-600 text-white p-6 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="bg-white text-blue-600 p-3 rounded-full">
            <User size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{t.title}</h1>
            <p className="text-base text-blue-100">{t.subtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mt-6 md:mt-0">
          {[
            { key: 'home', icon: Home, label: t.home },
            { key: 'bills', icon: CreditCard, label: t.billPayments },
            { key: 'pension', icon: DollarSign, label: t.pensionStatus },
            { key: 'doctor', icon: Calendar, label: t.doctorBookings },
            { key: 'voice', icon: Mic, label: t.voiceCommands },
            { key: 'language', icon: Globe, label: t.languageSettings }
          ].map(({ key, icon: Icon, label }) => (
            <button
              key={key}
              onClick={() => setCurrentPage(key)}
              className={`flex items-center space-x-3 px-6 py-3 rounded-lg text-base font-medium transition-colors ${currentPage === key
                ? 'bg-blue-800 text-white'
                : 'bg-blue-500 hover:bg-blue-400 text-white'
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
