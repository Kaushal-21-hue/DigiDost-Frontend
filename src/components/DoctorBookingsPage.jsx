import React from 'react';
import { Calendar } from 'lucide-react';

const doctors = [
  { id: 1, name: 'Dr. A. Sharma', specialty: 'Cardiologist', available: true },
  { id: 2, name: 'Dr. R. Mehta', specialty: 'Orthopedic', available: false },
  { id: 3, name: 'Dr. S. Khan', specialty: 'General Physician', available: true },
];

const DoctorBookingsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Calendar className="w-6 h-6" />
              Doctor Appointments
            </h1>
            <p className="text-green-100 mt-1">Book an appointment with your preferred doctor below.</p>
          </div>

          {/* Doctor Cards */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {doctors.map(({ id, name, specialty, available }) => (
              <div
                key={id}
                className={`rounded-lg p-5 border shadow-sm transition-all duration-200 ${available ? 'bg-white' : 'bg-gray-100'
                  }`}
              >
                <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
                <p className="text-gray-600">{specialty}</p>
                <p
                  className={`mt-2 text-sm font-medium ${available ? 'text-green-600' : 'text-red-500'
                    }`}
                >
                  {available ? 'Available' : 'Not Available'}
                </p>
                <div className="mt-4">
                  <button
                    disabled={!available}
                    className={`w-full px-4 py-2 rounded-md text-white transition-all ${available
                      ? 'bg-blue-600 hover:bg-blue-700'
                      : 'bg-gray-400 cursor-not-allowed'
                      }`}
                  >
                    Book Appointment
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

export default DoctorBookingsPage;
