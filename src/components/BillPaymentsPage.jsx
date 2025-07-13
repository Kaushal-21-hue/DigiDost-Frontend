import React from 'react';
import { CreditCard } from 'lucide-react';

const BillPaymentsPage = () => {
  const mockBills = [
    { id: 1, type: 'Electricity Bill', dueDate: '25 July 2025', amount: '₹1,200' },
    { id: 2, type: 'Water Bill', dueDate: '28 July 2025', amount: '₹450' },
    { id: 3, type: 'Gas Bill', dueDate: '25 July 2025', amount: '₹650' },
    { id: 4, type: 'WiFi Bill', dueDate: '30 July 2025', amount: '₹600' },
    { id: 5, type: 'DTH / Cable TV Bill', dueDate: '27 July 2025', amount: '₹500' },
    { id: 4, type: 'Mobile Recharge Bill', dueDate: '1 Aug 2025', amount: '₹299' }
  ];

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
            {mockBills.map(({ id, type, dueDate, amount }) => (
              <div
                key={id}
                className="flex justify-between items-center p-4 border rounded-md shadow-sm bg-white hover:bg-gray-50 transition"
              >
                <div>
                  <p className="font-semibold text-gray-800">{type}</p>
                  <p className="text-sm text-gray-500">Due: {dueDate}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-red-600">{amount}</p>
                  <button className="mt-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded">
                    Pay Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillPaymentsPage;
