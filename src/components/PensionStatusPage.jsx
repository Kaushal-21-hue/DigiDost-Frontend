import React from 'react';
import { DollarSign } from 'lucide-react';
import { pensionData } from '../utils/mockData';

const PensionStatusPage = ({ t, showNotification }) => {
  const handleRefreshStatus = () => {
    showNotification(t.pensionStatusRefreshed, 'success');
  };

  return (
    <div className="min-h-screen bg-background-light py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="senior-card p-0 overflow-hidden"> {/* senior-card with no padding here */}
          {/* Header */}
          <div className="section-header-gradient bg-gradient-to-r from-accent-green-600 to-primary-700"> {/* New gradient */}
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <DollarSign className="w-6 h-6" />
              {t.pensionStatus}
            </h1>
            <p className="text-accent-green-100 mt-1">
              {t.pensionStatusMsg}
            </p>
          </div>

          {/* Pension Details */}
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-primary-50 p-4 rounded-lg shadow-sm border border-primary-100"> {/* Light primary bg, border */}
                <p className="text-text-medium text-lg">{t.amount}</p>
                <p className="text-3xl font-bold text-accent-green-700">{pensionData.amount}</p> {/* Accent green */}
              </div>
              <div className="bg-primary-50 p-4 rounded-lg shadow-sm border border-primary-100">
                <p className="text-text-medium text-lg">{t.lastPayment}</p>
                <p className="text-xl text-text-dark">{pensionData.lastPayment}</p>
              </div>
              <div className="bg-primary-50 p-4 rounded-lg shadow-sm border border-primary-100">
                <p className="text-text-medium text-lg">{t.nextPayment}</p>
                <p className="text-xl text-text-dark">{pensionData.nextPayment}</p>
              </div>
              <div className="bg-primary-50 p-4 rounded-lg shadow-sm border border-primary-100">
                <p className="text-text-medium text-lg">{t.status}</p>
                <p className={`text-xl font-semibold ${pensionData.status === 'Active' ? 'text-accent-green-600' : 'text-accent-red-600'}`}>
                  {pensionData.status}
                </p>
              </div>
            </div>

            <button
              onClick={handleRefreshStatus}
              className="w-full mt-4 bg-primary-600 hover:bg-primary-700 text-white senior-button"
            >
              {t.refreshStatus}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PensionStatusPage;