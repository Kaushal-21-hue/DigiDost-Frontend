// utils/mockData.js

export const bills = [
  // This data is now primarily used by HomePage, BillPaymentsPage uses its own for state management
  { id: 1, type: 'Electricity Bill', amount: '₹1200', due: '2025-07-25' },
  { id: 2, type: 'Water Bill', amount: '₹450', due: '2025-07-28' },
  { id: 3, type: 'Gas Bill', amount: '₹650', due: '2025-07-25' },
];

export const doctors = [
  { id: 1, name: 'Dr. Asha Mehta', specialty: 'Cardiologist', available: true },
  { id: 2, name: 'Dr. Ramesh Verma', specialty: 'Neurologist', available: false },
  { id: 3, name: 'Dr. Leela Gupta', specialty: 'Dentist', available: true },
];

export const pensionData = {
  amount: '₹15,000',
  lastPayment: '2025-07-01',
  nextPayment: '2025-08-01',
  status: 'Active',
};