import React, { useState } from 'react';
import { CreditCard } from 'lucide-react';

const BillPaymentsPage = () => {
  const [selectedBill, setSelectedBill] = useState(null);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);

  const mockBills = [
    { id: 1, type: 'Electricity Bill', dueDate: '25 July 2025', amount: '₹1,200' },
    { id: 2, type: 'Water Bill', dueDate: '28 July 2025', amount: '₹450' },
    { id: 3, type: 'Gas Bill', dueDate: '25 July 2025', amount: '₹650' },
    { id: 4, type: 'WiFi Bill', dueDate: '30 July 2025', amount: '₹600' },
    { id: 5, type: 'DTH / Cable TV Bill', dueDate: '27 July 2025', amount: '₹500' },
    { id: 6, type: 'Mobile Recharge Bill', dueDate: '1 Aug 2025', amount: '₹299' }
  ];

  const openPaymentOptions = (bill) => {
    setSelectedBill(bill);
    setShowPaymentOptions(true);
  };

  const handlePaymentMethod = (method) => {
    alert(`You selected ${method} for ${selectedBill.type} of amount ${selectedBill.amount}`);
    setShowPaymentOptions(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6">
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <CreditCard className="w-6 h-6" />
              Bill Payments
            </h1>
            <p className="text-indigo-100 mt-1">
              View and pay your upcoming utility bills here.
            </p>
          </div>

          {/* Bill List */}
          <div className="p-6 space-y-4">
            {mockBills.map((bill) => (
              <div
                key={bill.id}
                className="flex justify-between items-center p-4 border rounded-md shadow-sm bg-white hover:bg-gray-50 transition"
              >
                <div>
                  <p className="font-semibold text-gray-800">{bill.type}</p>
                  <p className="text-sm text-gray-500">Due: {bill.dueDate}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-red-600">{bill.amount}</p>
                  <button
                    onClick={() => openPaymentOptions(bill)}
                    className="mt-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded"
                  >
                    Pay Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Options Modal */}
      {showPaymentOptions && selectedBill && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl w-80">
            <h2 className="text-lg font-bold mb-2">Select Payment Method</h2>
            <p className="text-sm mb-4 text-gray-600">
              For: <span className="font-medium">{selectedBill.type}</span><br />
              Amount: <span className="font-semibold text-red-600">{selectedBill.amount}</span>
            </p>
            <div className="space-y-2">
              <button
                onClick={() => handlePaymentMethod('UPI')}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded"
              >
                UPI
              </button>
              <button
                onClick={() => handlePaymentMethod('Debit/Credit Card')}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
              >
                Debit / Credit Card
              </button>
              <button
                onClick={() => handlePaymentMethod('Net Banking')}
                className="w-full bg-purple-500 hover:bg-purple-600 text-white py-2 rounded"
              >
                Net Banking
              </button>
              <button
                onClick={() => setShowPaymentOptions(false)}
                className="w-full mt-2 text-sm text-gray-500 underline"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillPaymentsPage;
