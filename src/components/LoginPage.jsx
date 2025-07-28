import React, { useState, useEffect } from 'react';
import { User } from 'lucide-react';

const Login = ({ t }) => {
    const [isSignup, setIsSignup] = useState(false);
    const [showForgotPassword, setShowForgotPassword] = useState(false);
    const [otpSent, setOtpSent] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [popupMessage, setPopupMessage] = useState('');

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        if (isSignup) {
            console.log('Signup:', formData);
            // TODO: Replace with actual signup API call
            setPopupMessage('Signup Successful!');
        } else {
            console.log('Login:', {
                email: formData.email,
                password: formData.password
            });
            // TODO: Replace with actual login API call
            setPopupMessage('Login Successful!');
        }
        setShowPopup(true);
    };

    const handleSendOTP = () => {
        console.log('Sending OTP to:', formData.email);
        // TODO: Replace with actual OTP sending logic
        setOtpSent(true);
    };

    useEffect(() => {
        if (showPopup) {
            const timer = setTimeout(() => setShowPopup(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [showPopup]);

    return (
        <div className="min-h-screen bg-background-blue py-8 px-4 relative">
            <div className="max-w-xl mx-auto">
                <div className="senior-card p-0 overflow-hidden">

                    {/* Header */}
                    <div className="section-header-gradient bg-gradient-to-r from-primary-600 to-accent-blue-700">
                        <h1 className="text-2xl font-bold flex items-center gap-2 text-white p-4">
                            <User className="w-6 h-6" />
                            {showForgotPassword
                                ? 'Reset Password'
                                : isSignup
                                    ? 'Create Account'
                                    : 'Welcome Back'}
                        </h1>
                        <p className="text-primary-200 px-4 pb-2">
                            {showForgotPassword
                                ? 'Enter your registered email to receive an OTP'
                                : isSignup
                                    ? 'Signup to get started'
                                    : 'Please login to continue'}
                        </p>
                    </div>

                    {/* Form Body */}
                    <div className="p-6 space-y-5 bg-white">
                        {showForgotPassword ? (
                            <>
                                <div>
                                    <label className="block text-sm text-text-medium mb-1">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter registered email"
                                        className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    />
                                </div>

                                <button
                                    onClick={handleSendOTP}
                                    className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-lg font-semibold transition"
                                >
                                    Send OTP
                                </button>

                                {otpSent && (
                                    <p className="text-sm text-green-600 text-center mt-2">OTP sent to your email!</p>
                                )}

                                <p className="text-sm text-center mt-4 text-text-medium">
                                    Back to{' '}
                                    <button
                                        onClick={() => setShowForgotPassword(false)}
                                        className="text-primary-600 font-medium hover:underline"
                                    >
                                        Login
                                    </button>
                                </p>
                            </>
                        ) : (
                            <>
                                {isSignup && (
                                    <div>
                                        <label className="block text-sm text-text-medium mb-1">Full Name</label>
                                        <input
                                            type="text"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            placeholder="Enter your name"
                                            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                                        />
                                    </div>
                                )}

                                <div>
                                    <label className="block text-sm text-text-medium mb-1">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-text-medium mb-1">Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                        className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    />
                                </div>

                                {/* Forgot Password Link */}
                                {!isSignup && (
                                    <p
                                        onClick={() => setShowForgotPassword(true)}
                                        className="text-sm text-primary-600 hover:underline cursor-pointer text-right"
                                    >
                                        Forgot Password?
                                    </p>
                                )}

                                <button
                                    onClick={handleSubmit}
                                    className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-lg font-semibold transition"
                                >
                                    {isSignup ? 'Sign Up' : 'Login'}
                                </button>

                                {/* Toggle Login / Signup */}
                                <p className="text-center text-sm text-text-medium mt-4">
                                    {isSignup ? 'Already have an account?' : "Don't have an account?"}
                                    <button
                                        onClick={() => setIsSignup(!isSignup)}
                                        className="ml-1 text-primary-600 font-medium hover:underline"
                                    >
                                        {isSignup ? 'Login' : 'Signup'}
                                    </button>
                                </p>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Success Popup */}
            {showPopup && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                    <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                        <p className="text-lg font-semibold mb-4">{popupMessage}</p>
                        <button
                            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded"
                            onClick={() => setShowPopup(false)}
                        >
                            OK
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Login;
