import React, { useState } from 'react';
import { CalendarHeart } from 'lucide-react';

const doctors = [
  { id: 1, name: 'Dr. Asha Mehta', specialty: 'Cardiologist', available: true },
  { id: 2, name: 'Dr. Ramesh Verma', specialty: 'Neurologist', available: false },
  { id: 3, name: 'Dr. Leela Gupta', specialty: 'Dentist', available: true },
];

const DoctorBookingsPage = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [formData, setFormData] = useState({ name: '', date: '', time: '' });
  const [confirmation, setConfirmation] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBook = () => {
    if (formData.name && formData.date && formData.time) {
      setConfirmation({
        doctor: selectedDoctor.name,
        ...formData
      });
      setFormData({ name: '', date: '', time: '' });
      setSelectedDoctor(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      {/* Section Header */}
      <div className="bg-blue-600 text-white px-6 py-4 rounded-t-md flex items-center gap-2">
        <CalendarHeart className="w-6 h-6" />
        <h2 className="text-xl font-semibold">Doctor Appointments</h2>
      </div>

      {/* Doctor List */}
      <div className="bg-white shadow-lg rounded-b-md border border-blue-200 p-6 grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
        {doctors.map((doc) => (
          <div key={doc.id} className="p-4 border rounded-lg shadow-sm hover:shadow-md transition">
            <h3 className="text-lg font-semibold text-gray-800">{doc.name}</h3>
            <p className="text-gray-500">{doc.specialty}</p>
            <p className={`text-sm font-medium ${doc.available ? 'text-green-600' : 'text-red-600'}`}>
              {doc.available ? 'Available' : 'Not Available'}
            </p>
            {doc.available && (
              <button
                onClick={() => setSelectedDoctor(doc)}
                className="mt-2 bg-blue-600 text-white py-1.5 px-4 rounded hover:bg-blue-700 text-sm"
              >
                Book Appointment
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Appointment Form */}
      {selectedDoctor && (
        <div className="mt-8 bg-white border border-blue-300 p-6 rounded shadow-md max-w-xl mx-auto">
          <h3 className="text-xl font-bold mb-4 text-blue-800">
            Book Appointment with {selectedDoctor.name}
          </h3>
          <div className="space-y-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <div className="flex gap-4">
              <button
                onClick={handleBook}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Confirm Booking
              </button>
              <button
                onClick={() => setSelectedDoctor(null)}
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation */}
      {confirmation && (
        <div className="mt-6 p-4 bg-green-100 border-l-4 border-green-600 rounded text-green-800">
          Appointment confirmed with <strong>{confirmation.doctor}</strong> on{' '}
          <strong>{confirmation.date}</strong> at <strong>{confirmation.time}</strong>. Thank you,{' '}
          {confirmation.name}!
        </div>
      )}
    </div>
  );
};

export default DoctorBookingsPage;
