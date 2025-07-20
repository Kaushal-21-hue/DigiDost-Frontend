import React from 'react';
import { CreditCard, DollarSign, Calendar, MicOff, Mic, Globe } from 'react-feather';
import { translations } from '../utils/translations';
import { bills, doctors, pensionData } from '../utils/mockData';

const HomePage = ({ setCurrentPage, isListening, startListening }) => {
  const t = translations.en;
  const selectLanguage = t.selectLanguage;

  return (
    <div className="space-y-12">
      <div className="text-center bg-gradient-to-r from-blue-50 to-green-50 p-12 rounded-2xl">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-6">{t.welcome}</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t.welcomeMsg}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Feature Cards */}
        {[
          {
            key: 'bills',
            icon: CreditCard,
            label: t.payBills,
            color: 'bg-red-500',
            description: 'Pay your utility bills easily'
          },
          {
            key: 'pension',
            icon: DollarSign,
            label: t.checkPension,
            color: 'bg-green-500',
            description: 'Check your pension status'
          },
          {
            key: 'doctor',
            icon: Calendar,
            label: t.bookDoctor,
            color: 'bg-blue-500',
            description: 'Book medical appointments'
          }
        ].map(({ key, icon: Icon, label, color, description }) => (
          <button
            key={key}
            onClick={() => setCurrentPage(key)}
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-2 border-gray-100 hover:border-blue-300 text-left"
          >
            <div className={`${color} text-white p-5 rounded-lg w-fit mb-6`}>
              <Icon size={40} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">{label}</h3>
            <p className="text-gray-600">{description}</p>
          </button>
        ))}
      </div>

      {/* Upcoming Bills Section */}
      <section className="bg-white p-8 rounded-xl shadow-lg max-w-5xl mx-auto">
        <h3 className="text-3xl font-bold text-gray-800 mb-6">Upcoming Bills</h3>
        <div className="space-y-4">
          {bills.map(({ id, type, amount, due }) => (
            <div key={id} className="flex justify-between items-center border-b border-gray-200 pb-3">
              <div>
                <p className="text-lg font-semibold text-gray-700">{type}</p>
                <p className="text-sm text-gray-500">Due Date: {due}</p>
              </div>
              <p className="text-lg font-bold text-red-600">{amount}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pension Status Section */}
      <section className="bg-white p-8 rounded-xl shadow-lg max-w-5xl mx-auto">
        <h3 className="text-3xl font-bold text-gray-800 mb-6">Pension Status</h3>
        <div className="grid grid-cols-2 gap-8 max-w-md">
          <div>
            <p className="text-gray-600">Amount</p>
            <p className="text-2xl font-bold text-green-700">{pensionData.amount}</p>
          </div>
          <div>
            <p className="text-gray-600">Last Payment</p>
            <p className="text-lg">{pensionData.lastPayment}</p>
          </div>
          <div>
            <p className="text-gray-600">Next Payment</p>
            <p className="text-lg">{pensionData.nextPayment}</p>
          </div>
          <div>
            <p className="text-gray-600">Status</p>
            <p className={`text-lg font-semibold ${pensionData.status === 'Active' ? 'text-green-600' : 'text-red-600'}`}>
              {pensionData.status}
            </p>
          </div>
        </div>
      </section>

      {/* Available Doctors Section */}
      <section className="bg-white p-8 rounded-xl shadow-lg max-w-5xl mx-auto">
        <h3 className="text-3xl font-bold text-gray-800 mb-6">Available Doctors</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {doctors.map(({ id, name, specialty, available }) => (
            <div key={id} className="border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <h4 className="text-xl font-semibold text-gray-800">{name}</h4>
              <p className="text-gray-600 mb-2">{specialty}</p>
              <p className={`font-medium ${available ? 'text-green-600' : 'text-red-600'}`}>
                {available ? 'Available' : 'Unavailable'}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="bg-white p-8 rounded-xl shadow-lg max-w-5xl mx-auto">
        <h3 className="text-3xl font-bold text-gray-800 mb-6">Quick Actions</h3>
        <div className="flex flex-wrap gap-6">
          <button
            onClick={startListening}
            className={`flex items-center space-x-3 px-8 py-4 rounded-lg font-semibold transition-colors ${isListening
              ? 'bg-red-500 text-white'
              : 'bg-green-500 hover:bg-green-600 text-white'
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
    </div>
  );
};

export default HomePage;
