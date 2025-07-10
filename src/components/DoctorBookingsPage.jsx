const DoctorBookingsPage = () => (
  <div className="space-y-6">
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.doctorBookings}</h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {t.selectDoctor}
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {doctors.map((doctor) => (
              <button
                key={doctor.id}
                onClick={() => setSelectedDoctor(doctor.id)}
                className={`p-4 rounded-lg border-2 text-left transition-colors ${selectedDoctor === doctor.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                  }`}
              >
                <h3 className="font-semibold text-gray-800">{doctor.name}</h3>
                <p className="text-sm text-gray-600">{doctor.specialty}</p>
                <span className="inline-block mt-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                  Available
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {t.selectDate}
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-lg"
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        <button
          onClick={handleDoctorBooking}
          disabled={!selectedDoctor || !selectedDate}
          className={`w-full py-3 px-6 rounded-lg font-medium text-lg ${selectedDoctor && selectedDate
              ? 'bg-blue-500 hover:bg-blue-600 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
        >
          {t.bookAppointment}
        </button>
      </div>
    </div>
  </div>
);
export default DoctorBookingsPage;