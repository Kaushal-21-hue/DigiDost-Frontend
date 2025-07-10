const PensionStatusPage = () => (
  <div className="space-y-6">
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.pensionStatus}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-green-50 p-6 rounded-lg">
          <div className="flex items-center space-x-3 mb-4">
            <CheckCircle className="text-green-600" size={24} />
            <h3 className="text-lg font-semibold text-green-800">Status: {pensionData.status}</h3>
          </div>
          <p className="text-2xl font-bold text-green-600 mb-2">{pensionData.amount}</p>
          <p className="text-sm text-green-700">Monthly Pension Amount</p>
        </div>

        <div className="bg-blue-50 p-6 rounded-lg">
          <div className="flex items-center space-x-3 mb-4">
            <Clock className="text-blue-600" size={24} />
            <h3 className="text-lg font-semibold text-blue-800">Payment Schedule</h3>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-blue-700">
              <span className="font-medium">Last Payment:</span> {pensionData.lastPayment}
            </p>
            <p className="text-sm text-blue-700">
              <span className="font-medium">Next Payment:</span> {pensionData.nextPayment}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);
export default PensionStatusPage;