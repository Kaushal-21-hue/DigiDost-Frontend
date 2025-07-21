import React, { useState } from 'react';
import { CalendarHeart } from 'lucide-react';

const doctors = [
  { id: 1, name: 'Dr. Asha Mehta', specialty: 'Cardiologist', available: true },
  { id: 2, name: 'Dr. Ramesh Verma', specialty: 'Neurologist', available: false },
  { id: 3, name: 'Dr. Leela Gupta', specialty: 'Dentist', available: true },
];

const DoctorBookingsPage = ({ t, showNotification }) => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [formData, setFormData] = useState({ patientName: '', date: '', time: '' });
  const [bookedAppointments, setBookedAppointments] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBook = () => {
    if (formData.patientName && formData.date && formData.time && selectedDoctor) {
      const newAppointment = {
        id: Date.now(),
        doctor: selectedDoctor.name,
        specialty: selectedDoctor.specialty,
        ...formData
      };
      setBookedAppointments((prev) => [...prev, newAppointment]);
      showNotification(
        `${t.appointmentConfirmed}: ${newAppointment.doctor} ${t.on} ${newAppointment.date} ${t.at} ${newAppointment.time}. ${t.thankYou}, ${newAppointment.patientName}!`,
        'success'
      );
      setFormData({ patientName: '', date: '', time: '' });
      setSelectedDoctor(null);
    } else {
      showNotification(t.fillAllDetails, 'error');
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 bg-background-light">
      {/* Section Header */}
      <div className="section-header-gradient bg-gradient-to-r from-accent-blue-600 to-primary-700"> {/* New gradient */}
        <CalendarHeart className="w-6 h-6" />
        <h2 className="text-xl font-semibold">{t.doctorAppointments}</h2>
      </div>

      {/* Doctor List */}
      <div className="senior-card rounded-t-none border-t-0 p-6 grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6"> {/* senior-card applied */}
        {doctors.map((doc) => (
          <div key={doc.id} className="p-4 border border-border-light rounded-lg shadow-sm bg-background-offwhite hover:shadow-md transition"> {/* Refined card styles */}
            <h3 className="text-lg font-semibold text-text-dark">{doc.name}</h3>
            <p className="text-text-medium">{doc.specialty}</p>
            <p className={`text-base font-medium ${doc.available ? 'text-accent-green-600' : 'text-accent-red-600'}`}>
              {doc.available ? t.available : t.notAvailable}
            </p>
            {doc.available && (
              <button
                onClick={() => setSelectedDoctor(doc)}
                className="mt-2 bg-accent-blue-600 text-white senior-button px-4 py-2 text-sm hover:bg-accent-blue-700"
              >
                {t.bookAppointment}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Appointment Form */}
      {selectedDoctor && (
        <div className="mt-8 senior-card max-w-xl mx-auto"> {/* senior-card applied */}
          <h3 className="text-2xl font-bold mb-4 text-primary-800">
            {t.bookAppointmentWith} {selectedDoctor.name}
          </h3>
          <div className="space-y-4">
            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              placeholder={t.yourNamePlaceholder}
              className="senior-input"
            />
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="senior-input"
            />
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="senior-input"
            />
            <div className="flex gap-4">
              <button
                onClick={handleBook}
                className="bg-accent-green-600 text-white senior-button hover:bg-accent-green-700"
              >
                {t.confirmBooking}
              </button>
              <button
                onClick={() => setSelectedDoctor(null)}
                className="bg-text-medium text-white senior-button hover:bg-text-dark"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Booked Appointments List */}
      {bookedAppointments.length > 0 && (
        <div className="mt-8 senior-card max-w-xl mx-auto"> {/* senior-card applied */}
          <h3 className="text-2xl font-bold mb-4 text-primary-800">{t.yourAppointments}</h3>
          <div className="space-y-4">
            {bookedAppointments.map((appt) => (
              <div key={appt.id} className="p-4 border border-border-light rounded-lg bg-primary-50"> {/* Light primary bg */}
                <p className="font-semibold text-text-dark">{appt.doctor} ({appt.specialty})</p>
                <p className="text-text-medium">{t.patientName}: {appt.patientName}</p>
                <p className="text-text-medium">{t.date}: {appt.date} {t.at} {appt.time}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorBookingsPage;