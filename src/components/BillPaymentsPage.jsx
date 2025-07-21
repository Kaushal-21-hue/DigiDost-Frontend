import React, { useState } from 'react';
import { CreditCard } from 'lucide-react';

const BillPaymentsPage = ({ t, showNotification }) => {
  const [selectedBill, setSelectedBill] = useState(null);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);

  const [mockBills, setMockBills] = useState([
    { id: 1, type: 'Electricity Bill', dueDate: '25 July 2025', amount: '₹1,200' },
    { id: 2, type: 'Water Bill', dueDate: '28 July 2025', amount: '₹450' },
    { id: 3, type: 'Gas Bill', dueDate: '25 July 2025', amount: '₹650' },
    { id: 4, type: 'WiFi Bill', dueDate: '30 July 2025', amount: '₹600' },
    { id: 5, type: 'DTH / Cable TV Bill', dueDate: '27 July 2025', amount: '₹500' },
    { id: 6, type: 'Mobile Recharge Bill', dueDate: '1 Aug 2025', amount: '₹299' }
  ]);

  const openPaymentOptions = (bill) => {
    setSelectedBill(bill);
    setShowPaymentOptions(true);
  };

  const handlePaymentMethod = (method) => {
    showNotification(`${t.paymentOf} ${selectedBill.amount} ${t.for} ${selectedBill.type} ${t.via} ${method} ${t.successful}!`, 'success');

    setMockBills(prevBills => prevBills.filter(bill => bill.id !== selectedBill.id));

    setShowPaymentOptions(false);
    setSelectedBill(null);
  };

  return (
    <div className="min-h-screen bg-background-light py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="senior-card p-0 overflow-hidden"> {/* senior-card with no padding here, padding inside */}
          {/* Header */}
          <div className="section-header-gradient bg-gradient-to-r from-primary-600 to-accent-blue-700">
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <CreditCard className="w-6 h-6" />
              {t.billPayments}
            </h1>
            <p className="text-primary-200 mt-1">
              {t.payBillsMsg}
            </p>
          </div>

          {/* Bill List */}
          <div className="p-6 space-y-4">
            {mockBills.length > 0 ? (
              mockBills.map((bill) => (
                <div
                  key={bill.id}
                  className="flex justify-between items-center p-4 border border-border-light rounded-md shadow-sm bg-background-offwhite hover:bg-primary-50 transition senior-card-inner"
                >
                  <div>
                    <p className="font-semibold text-text-dark">{bill.type}</p>
                    <p className="text-sm text-text-medium">{t.dueDate}: {bill.dueDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-accent-red-600">{bill.amount}</p>
                    <button
                      onClick={() => openPaymentOptions(bill)}
                      className="mt-2 bg-accent-blue-600 hover:bg-accent-blue-700 text-white px-4 py-2 rounded-lg text-base font-semibold transition senior-button-sm"
                    >
                      {t.payNow}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-text-medium text-lg py-8">{t.noUpcomingBills}</p>
            )}
          </div>
        </div>
      </div>

      {/* Payment Options Modal */}
      {showPaymentOptions && selectedBill && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-background-offwhite p-8 rounded-xl shadow-2xl w-96 glass-effect"> {/* Larger, glass effect modal */}
            <h2 className="text-2xl font-bold mb-4 text-text-dark">{t.selectPaymentMethod}</h2>
            <p className="text-base mb-6 text-text-medium">
              {t.for}: <span className="font-medium text-text-dark">{selectedBill.type}</span><br />
              {t.amount}: <span className="font-semibold text-accent-red-600">{selectedBill.amount}</span>
            </p>
            <div className="space-y-4">
              <button
                onClick={() => handlePaymentMethod('UPI')}
                className="w-full bg-accent-green-600 hover:bg-accent-green-700 text-white senior-button"
              >
                UPI
              </button>
              <button
                onClick={() => handlePaymentMethod('Debit/Credit Card')}
                className="w-full bg-accent-blue-600 hover:bg-accent-blue-700 text-white senior-button"
              >
                {t.debitCreditCard}
              </button>
              <button
                onClick={() => handlePaymentMethod('Net Banking')}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white senior-button"
              >
                {t.netBanking}
              </button>
              <button
                onClick={() => setShowPaymentOptions(false)}
                className="w-full mt-4 text-lg text-text-light hover:text-text-dark font-medium underline transition-colors"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillPaymentsPage;