import React, { useState } from 'react';
import { Home, CreditCard, DollarSign, Calendar, Mic, Globe, User, Star, Phone, Mail, CheckCircle, Shield, Heart, Users } from 'lucide-react';

const DigiDostHomepage = () => {
  const [activeTab, setActiveTab] = useState('home');

  const navigationItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'bills', label: 'Bill Payments', icon: CreditCard },
    { id: 'pension', label: 'Pension Status', icon: DollarSign },
    { id: 'doctor', label: 'Doctor Bookings', icon: Calendar },
    { id: 'voice', label: 'Voice Commands', icon: Mic },
    { id: 'language', label: 'Language Settings', icon: Globe }
  ];

  const upcomingBills = [
    { type: 'Electricity', dueDate: '25 Jul 2025', amount: '₹1,250' },
    { type: 'Water', dueDate: '28 Jul 2025', amount: '₹450' }
  ];

  const testimonials = [
    {
      name: "Mrs. Kamala Devi",
      age: "68, Delhi",
      quote: "I never thought I could pay bills using just my voice. Yesterday, I paid my phone bill while having my morning tea. It felt like magic!",
      rating: 5
    },
    {
      name: "Mr. Rajesh Kumar",
      age: "72, Mumbai",
      quote: "I can finally read everything on my phone without my reading glasses. The letters are so big and clear!",
      rating: 5
    },
    {
      name: "Mrs. Lakshmi Iyer",
      age: "70, Chennai",
      quote: "DigiDost has given me my independence back. I don't need to ask my children to help me with online payments anymore.",
      rating: 5
    }
  ];

  const features = [
    {
      icon: Mic,
      title: "Voice Commands",
      description: "Just speak and DigiDost listens",
      examples: ["Pay my electricity bill", "Check my pension status", "Book appointment with Dr. Sharma"],
      color: "bg-purple-500"
    },
    {
      icon: Globe,
      title: "Large Font Options",
      description: "See clearly, navigate easily",
      examples: ["Extra large text", "High contrast colors", "Clear, recognizable icons"],
      color: "bg-blue-500"
    },
    {
      icon: Users,
      title: "Local Languages",
      description: "Speak in your mother tongue",
      examples: ["Hindi, Tamil, Telugu", "Bengali, Gujarati, Marathi", "Voice commands in your language"],
      color: "bg-green-500"
    }
  ];

  const handleNavigation = (tabId) => {
    setActiveTab(tabId);
    console.log(`Navigating to ${tabId}`);
  };

  const handleQuickAction = (action) => {
    console.log(`Quick action: ${action}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Navigation */}
      {/* Removed internal navigation bar to avoid duplicate navigation */}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Welcome to DigiDost</h2>
          <p className="text-xl text-gray-600 mb-4">Your trusted digital companion for all daily needs</p>
          <p className="text-lg text-gray-500 italic">Making technology work for you, not against you</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
            <div className="flex flex-col items-center text-center">
              <div className="bg-red-500 rounded-2xl p-4 mb-6">
                <CreditCard className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Pay Bills</h3>
              <p className="text-gray-600 mb-6">Pay your utility bills easily - No more standing in long queues</p>
              <button
                onClick={() => handleQuickAction('pay-bills')}
                className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors duration-200"
              >
                Pay Now
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
            <div className="flex flex-col items-center text-center">
              <div className="bg-green-500 rounded-2xl p-4 mb-6">
                <DollarSign className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Check Pension</h3>
              <p className="text-gray-600 mb-6">Check your pension status - Stay informed about your benefits</p>
              <button
                onClick={() => handleQuickAction('check-pension')}
                className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors duration-200"
              >
                Check Status
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
            <div className="flex flex-col items-center text-center">
              <div className="bg-blue-500 rounded-2xl p-4 mb-6">
                <Calendar className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Book Doctor</h3>
              <p className="text-gray-600 mb-6">Book medical appointments - Healthcare at your fingertips</p>
              <button
                onClick={() => handleQuickAction('book-doctor')}
                className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-200"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>

        {/* Key Features Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Key Features That Make Your Life Easier</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-8">
                  <div className={`${feature.color} rounded-2xl p-4 w-16 h-16 flex items-center justify-center mb-6`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 mb-4 italic">"{feature.description}"</p>
                  <ul className="space-y-2">
                    {feature.examples.map((example, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        {example}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Bills Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Bills</h3>
          <div className="space-y-4">
            {upcomingBills.map((bill, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">{bill.type}</h4>
                  <p className="text-gray-600">Due Date: {bill.dueDate}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-red-600">{bill.amount}</p>
                  <button
                    onClick={() => handleQuickAction(`pay-${bill.type.toLowerCase()}`)}
                    className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors duration-200"
                  >
                    Pay Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Voice Command Feature */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-8 text-white text-center mb-12">
          <Mic className="h-16 w-16 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">Try Voice Commands</h3>
          <p className="text-lg mb-6">Say "DigiDost, pay my electricity bill" or "Check my pension status"</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <p className="font-semibold">"DigiDost, pay my electricity bill"</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <p className="font-semibold">"Check my pension status"</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <p className="font-semibold">"Book appointment with Dr. Sharma"</p>
            </div>
          </div>
          <button
            onClick={() => handleQuickAction('voice-command')}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
          >
            Start Voice Command
          </button>
        </div>

        {/* Testimonials Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">What Senior Users Are Saying</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <div className="bg-blue-500 rounded-full p-2 mr-3">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.age}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-blue-50 rounded-xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Why Choose DigiDost?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-500 rounded-full p-2">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Built Specifically for Seniors</h3>
                <p className="text-gray-700">Unlike other apps that try to serve everyone, DigiDost is designed exclusively for senior citizens. Every feature, every color, every word is chosen with your needs in mind.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-green-500 rounded-full p-2">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Privacy and Security</h3>
                <p className="text-gray-700">Your personal information is encrypted and never shared with anyone. All transactions are protected by bank-level security.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Getting Started Section */}
        <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-xl shadow-lg p-8 text-white text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Digital Journey?</h2>
          <p className="text-lg mb-6">Don't let technology intimidate you. With DigiDost, you're not just using an app - you're gaining a digital companion that understands your needs and respects your pace.</p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <h4 className="font-semibold mb-2">Day 1-2</h4>
              <p className="text-sm">Practice with voice commands</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <h4 className="font-semibold mb-2">Day 3-4</h4>
              <p className="text-sm">Set up bill payment accounts</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <h4 className="font-semibold mb-2">Day 5-6</h4>
              <p className="text-sm">Book your first appointment</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <h4 className="font-semibold mb-2">Day 7</h4>
              <p className="text-sm">Check pension and feel proud!</p>
            </div>
          </div>
          <button
            onClick={() => handleQuickAction('get-started')}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
          >
            Download DigiDost Today
          </button>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Support Always Available</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center">
              <Phone className="h-8 w-8 text-blue-500 mb-2" />
              <h3 className="font-semibold text-gray-900">Call Us</h3>
              <p className="text-blue-600 font-medium">1800-DIGIDOST</p>
              <p className="text-gray-600 text-sm">9 AM to 9 PM</p>
            </div>
            <div className="flex flex-col items-center">
              <Mail className="h-8 w-8 text-green-500 mb-2" />
              <h3 className="font-semibold text-gray-900">WhatsApp</h3>
              <p className="text-green-600 font-medium">+91-7370024412</p>
              <p className="text-gray-600 text-sm">Local language support</p>
            </div>
            <div className="flex flex-col items-center">
              <Globe className="h-8 w-8 text-purple-500 mb-2" />
              <h3 className="font-semibold text-gray-900">Website</h3>
              <p className="text-purple-600 font-medium">www.digidost.com</p>
              <p className="text-gray-600 text-sm">Video tutorials</p>
            </div>
          </div>
          <p className="mt-8 text-gray-600 italic">Remember: Age is just a number, and it's never too late to embrace technology that makes your life easier.</p>
        </div>
      </main>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex justify-around py-2">
          {navigationItems.slice(0, 5).map((item) => {
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`flex flex-col items-center p-2 rounded-lg ${
                  activeTab === item.id ? 'text-blue-600' : 'text-gray-500'
                }`}
              >
                <IconComponent className="h-6 w-6" />
                <span className="text-xs mt-1">{item.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DigiDostHomepage;
// This code defines the DigiDostHomepage component, which serves as the main page for the DigiDost app.
// It includes a navigation bar, quick actions for bill payments, pension status checks, and doctor bookings.
// The page also features key functionalities like voice commands, large font options, and local language support.
// Additionally, it showcases testimonials from senior users, highlights the app's benefits, and provides contact information for support.
// The layout is designed to be user-friendly, especially for senior citizens, with clear icons and large text.
// The component uses React hooks for state management and includes responsive design elements for mobile navigation.       
