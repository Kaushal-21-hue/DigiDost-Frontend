import React, { useState } from 'react';
import { Calendar, Phone, User, CreditCard, Download, Printer, CheckCircle, AlertCircle, HelpCircle } from 'lucide-react';

const PensionStatusChecker = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    pensionId: '',
    dateOfBirth: '',
    phoneNumber: ''
  });

  const [pensionStatus, setPensionStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [isConfirmed, setIsConfirmed] = useState(false);

  // Mock pension data for demonstration
  const mockPensionData = {
    'PHIN2546578': {
      name: 'Rajesh Kumar',
      pensionId: 'PHIN2546578',
      status: 'Active',
      lastPaymentDate: '15 June, 2025',
      nextPaymentDate: '15 July, 2025',
      monthlyAmount: '₹8,300',
      paymentMethod: 'Direct Bank Transfer',
      statusMessage: 'Your pension is active and payments are up to date.'
    },
    'PHIN1234567': {
      name: 'Sunita Devi',
      pensionId: 'PHIN1234567',
      status: 'Pending',
      lastPaymentDate: '15 May, 2025',
      nextPaymentDate: '15 June, 2025',
      monthlyAmount: '₹7,500',
      paymentMethod: 'Direct Bank Transfer',
      statusMessage: 'Your payment is being processed and will be credited soon.'
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear specific error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.pensionId.trim()) {
      newErrors.pensionId = 'Pension ID is required';
    } else if (!/^PHIN\d{7}$/.test(formData.pensionId)) {
      newErrors.pensionId = 'Invalid Pension ID format (e.g., PHIN1234567)';
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phoneNumber.replace(/\D/g, ''))) {
      newErrors.phoneNumber = 'Invalid phone number (10 digits required)';
    }

    if (!isConfirmed) {
      newErrors.confirmation = 'Please confirm that the information provided is correct';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const statusData = mockPensionData[formData.pensionId];

      if (statusData) {
        setPensionStatus(statusData);
      } else {
        setPensionStatus({
          error: 'Pension record not found. Please verify your details and try again.'
        });
      }

      setIsLoading(false);
    }, 2000);
  };

  const handleDownloadStatement = () => {
    alert('Pension statement download initiated. Please check your downloads folder.');
  };

  const handlePrintDetails = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <CreditCard className="w-6 h-6" />
              Check Your Pension Status
            </h1>
            <p className="text-blue-100 mt-2">
              Please enter your details below to check the status of your pension payments.
            </p>
          </div>

          {/* Form Section */}
          <div className="p-6">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mr-1" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.fullName ? 'border-red-500' : 'border-gray-300'
                      }`}
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                  )}
                </div>

                {/* Pension ID */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <CreditCard className="w-4 h-4 inline mr-1" />
                    Pension ID
                  </label>
                  <input
                    type="text"
                    name="pensionId"
                    value={formData.pensionId}
                    onChange={handleInputChange}
                    placeholder="Enter your pension ID"
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.pensionId ? 'border-red-500' : 'border-gray-300'
                      }`}
                  />
                  {errors.pensionId && (
                    <p className="text-red-500 text-sm mt-1">{errors.pensionId}</p>
                  )}
                </div>

                {/* Date of Birth */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.dateOfBirth ? 'border-red-500' : 'border-gray-300'
                      }`}
                  />
                  {errors.dateOfBirth && (
                    <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth}</p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Phone className="w-4 h-4 inline mr-1" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
                      }`}
                  />
                  {errors.phoneNumber && (
                    <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>
                  )}
                </div>
              </div>

              {/* Confirmation Checkbox */}
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="confirm"
                  checked={isConfirmed}
                  onChange={(e) => setIsConfirmed(e.target.checked)}
                  className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="confirm" className="text-sm text-gray-700">
                  I confirm that the information provided is correct
                </label>
              </div>
              {errors.confirmation && (
                <p className="text-red-500 text-sm">{errors.confirmation}</p>
              )}

              {/* Submit Button */}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isLoading}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Checking Pension Status...
                  </div>
                ) : (
                  'Check Pension Status'
                )}
              </button>
            </div>
          </div>

          {/* Pension Status Display */}
          {pensionStatus && (
            <div className="border-t bg-gray-50 p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Pension Status</h2>

              {pensionStatus.error ? (
                <div className="bg-red-50 border border-red-200 rounded-md p-4 flex items-start">
                  <AlertCircle className="w-5 h-5 text-red-500 mr-3 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-red-800">Error</h3>
                    <p className="text-red-700 mt-1">{pensionStatus.error}</p>
                  </div>
                </div>
              ) : (
                <div className="bg-green-50 border border-green-200 rounded-md p-4">
                  <div className="flex items-center mb-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    <h3 className="font-medium text-green-800">
                      Pension {pensionStatus.status}
                    </h3>
                  </div>
                  <p className="text-green-700 mb-4">{pensionStatus.statusMessage}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-white p-3 rounded border">
                      <p className="text-sm text-gray-600">Name:</p>
                      <p className="font-medium">{pensionStatus.name}</p>
                    </div>
                    <div className="bg-white p-3 rounded border">
                      <p className="text-sm text-gray-600">Pension ID:</p>
                      <p className="font-medium">{pensionStatus.pensionId}</p>
                    </div>
                    <div className="bg-white p-3 rounded border">
                      <p className="text-sm text-gray-600">Last Payment Date:</p>
                      <p className="font-medium">{pensionStatus.lastPaymentDate}</p>
                    </div>
                    <div className="bg-white p-3 rounded border">
                      <p className="text-sm text-gray-600">Next Payment Date:</p>
                      <p className="font-medium">{pensionStatus.nextPaymentDate}</p>
                    </div>
                    <div className="bg-white p-3 rounded border">
                      <p className="text-sm text-gray-600">Monthly Amount:</p>
                      <p className="font-medium text-green-600">{pensionStatus.monthlyAmount}</p>
                    </div>
                    <div className="bg-white p-3 rounded border">
                      <p className="text-sm text-gray-600">Payment Method:</p>
                      <p className="font-medium">{pensionStatus.paymentMethod}</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={handleDownloadStatement}
                      className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Statement
                    </button>
                    <button
                      onClick={handlePrintDetails}
                      className="flex items-center justify-center px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
                    >
                      <Printer className="w-4 h-4 mr-2" />
                      Print Details
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Help Section */}
          <div className="border-t bg-gray-50 p-6">
            <h3 className="text-lg font-medium text-gray-800 mb-3 flex items-center">
              <HelpCircle className="w-5 h-5 mr-2" />
              Need Help?
            </h3>
            <p className="text-gray-600 mb-3">
              If you have any questions or need assistance, please contact our support team:
            </p>
            <div className="space-y-2 text-sm">
              <p className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-blue-600" />
                <span className="font-medium">Helpline:</span> 1800-180-1551
              </p>
              <p className="flex items-center">
                <span className="w-4 h-4 mr-2 text-blue-600">✉</span>
                <span className="font-medium">Email:</span> support@digitalindia.gov.in
              </p>
              <p className="flex items-center">
                <span className="w-4 h-4 mr-2 text-blue-600">🌐</span>
                <span className="font-medium">Visit your nearest Pension Office</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PensionStatusChecker;