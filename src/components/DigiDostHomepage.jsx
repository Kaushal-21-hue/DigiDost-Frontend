import React, { useState } from 'react';
import { Home, CreditCard, DollarSign, Calendar, Mic, Globe, User, Star, Phone, Mail, CheckCircle, Shield, Heart, Users } from 'lucide-react';

const DigiDostHomepage = ({ setCurrentPage, t, showNotification }) => {
  // Mock data - ideally, these would come from props or a global state/context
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
      description: "Speak to get things done",
      examples: ["Pay my electricity bill", "Check my pension status", "Book appointment with Dr. Sharma"],
      color: "bg-primary-500" // Using primary color
    },
    {
      icon: Globe,
      title: "Large Font Options",
      description: "See clearly, navigate easily",
      examples: ["Extra large text", "High contrast colors", "Clear, recognizable icons"],
      color: "bg-accent-blue-500" // Using accent blue
    },
    {
      icon: Users,
      title: "Local Languages",
      description: "Speak in your mother tongue",
      examples: ["Hindi, Tamil, Telugu", "Bengali, Gujarati, Marathi", "Voice commands in your language"],
      color: "bg-accent-green-500" // Using accent green
    }
  ];

  const handleQuickAction = (action) => {
    if (action === 'book-doctor') {
      setCurrentPage('doctor');
      showNotification(t.quickActionDoctor, 'success');
    } else if (action.trim() === 'pension') {
      setCurrentPage('pension');
      showNotification(t.quickActionPension, 'success');
    } else if (action === 'bills') {
      setCurrentPage('bills');
      showNotification(t.quickActionBills, 'success');
    } else if (action === 'voice-command') {
      setCurrentPage('voice');
      showNotification(t.quickActionVoice, 'success');
    } else if (action === 'get-started') {
      showNotification(t.quickActionGetStarted, 'success');
    }
  };

  return (
    <div className="min-h-screen bg-background-light">
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="text-center mb-12 bg-primary-50 p-12 rounded-2xl shadow-inner"> {/* Light primary bg */}
          <h2 className="text-4xl font-extrabold text-text-dark mb-4">{t.welcome}</h2> {/* Dark text */}
          <p className="text-xl text-text-medium mb-4">{t.welcomeMsg}</p> {/* Medium text */}
          <p className="text-lg text-text-light italic">{t.tagline}</p> {/* Light text */}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="senior-card"> {/* Using senior-card */}
            <div className="flex flex-col items-center text-center">
              <div className="bg-accent-red-500 rounded-2xl p-4 mb-6 shadow-md"> {/* Accent red */}
                <CreditCard className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-text-dark mb-3">{t.payBills}</h3>
              <p className="text-text-medium mb-6">{t.payBillsDesc}</p>
              <button
                onClick={() => handleQuickAction('bills')}
                className="bg-accent-red-600 text-white senior-button hover:bg-accent-red-700"
              >
                {t.payNow}
              </button>
            </div>
          </div>

          <div className="senior-card"> {/* Using senior-card */}
            <div className="flex flex-col items-center text-center">
              <div className="bg-accent-green-500 rounded-2xl p-4 mb-6 shadow-md"> {/* Accent green */}
                <DollarSign className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-text-dark mb-3">{t.checkPension}</h3>
              <p className="text-text-medium mb-6">{t.checkPensionDesc}</p>
              <button
                onClick={() => handleQuickAction('pension')}
                className="bg-accent-green-600 text-white senior-button hover:bg-accent-green-700"
              >
                {t.checkStatus}
              </button>
            </div>
          </div>

          <div className="senior-card"> {/* Using senior-card */}
            <div className="flex flex-col items-center text-center">
              <div className="bg-accent-blue-500 rounded-2xl p-4 mb-6 shadow-md"> {/* Accent blue */}
                <Calendar className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-text-dark mb-3">{t.bookDoctor}</h3>
              <p className="text-text-medium mb-6">{t.bookDoctorDesc}</p>
              <button
                onClick={() => handleQuickAction('book-doctor')}
                className="bg-accent-blue-600 text-white senior-button hover:bg-accent-blue-700"
              >
                {t.bookNow}
              </button>
            </div>
          </div>
        </div>

        {/* Key Features Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-text-dark text-center mb-8">{t.keyFeatures}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="senior-card"> {/* Using senior-card */}
                  <div className={`${feature.color} rounded-2xl p-4 w-16 h-16 flex items-center justify-center mb-6 shadow-md`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-text-dark mb-3">{feature.title}</h3>
                  <p className="text-text-medium mb-4 italic">"{feature.description}"</p>
                  <ul className="space-y-2">
                    {feature.examples.map((example, idx) => (
                      <li key={idx} className="flex items-center text-base text-text-medium"> {/* Adjusted text size */}
                        <CheckCircle className="h-5 w-5 text-accent-green-500 mr-2" /> {/* Accent green icon */}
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
        <div className="senior-card mb-12"> {/* Using senior-card */}
          <h3 className="text-2xl font-bold text-text-dark mb-6">{t.upcomingBills}</h3>
          <div className="space-y-4">
            {upcomingBills.map((bill, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-primary-50 rounded-lg border border-primary-100 hover:bg-primary-100 transition-colors duration-200"> {/* Light primary bg, border */}
                <div>
                  <h4 className="text-lg font-semibold text-text-dark">{bill.type}</h4>
                  <p className="text-text-medium">{t.dueDate}: {bill.dueDate}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-accent-red-600">{bill.amount}</p> {/* Accent red for amount */}
                  <button
                    onClick={() => handleQuickAction('bills')}
                    className="mt-2 bg-accent-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-accent-blue-700 transition-colors duration-200"
                  >
                    {t.payNow}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Voice Command Feature */}
        <div className="bg-gradient-to-r from-primary-600 to-accent-blue-700 rounded-xl shadow-lg p-8 text-white text-center mb-12"> {/* New gradient */}
          <Mic className="h-16 w-16 mx-auto mb-4 text-white animate-pulse-once" /> {/* Added pulse animation */}
          <h3 className="text-2xl font-bold mb-4">{t.tryVoiceCommands}</h3>
          <p className="text-lg mb-6">{t.voiceCommandIntro}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="glass-effect rounded-lg p-4"> {/* Applied glass effect */}
              <p className="font-semibold text-white">"{t.voiceExample1}"</p>
            </div>
            <div className="glass-effect rounded-lg p-4"> {/* Applied glass effect */}
              <p className="font-semibold text-white">"{t.voiceExample2}"</p>
            </div>
            <div className="glass-effect rounded-lg p-4"> {/* Applied glass effect */}
              <p className="font-semibold text-white">"{t.voiceExample3}"</p>
            </div>
          </div>
          <button
            onClick={() => handleQuickAction('voice-command')}
            className="bg-primary-100 text-primary-800 senior-button hover:bg-primary-200"
          >
            {t.startVoiceCommand}
          </button>
        </div>

        {/* Testimonials Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-text-dark text-center mb-8">{t.testimonialsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="senior-card"> {/* Using senior-card */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-text-medium mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <div className="bg-primary-500 rounded-full p-2 mr-3 shadow-sm"> {/* Primary color */}
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-text-dark">{testimonial.name}</p>
                    <p className="text-sm text-text-medium">{testimonial.age}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-primary-50 rounded-xl p-8 mb-12 border border-primary-100 shadow-inner"> {/* Light primary bg, border */}
          <h2 className="text-3xl font-bold text-text-dark text-center mb-8">{t.whyChooseDigiDost}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <div className="bg-primary-500 rounded-full p-2 shadow-md"> {/* Primary color */}
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-text-dark mb-2">{t.benefit1Title}</h3>
                <p className="text-text-medium">{t.benefit1Desc}</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-accent-green-500 rounded-full p-2 shadow-md"> {/* Accent green */}
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-text-dark mb-2">{t.benefit2Title}</h3>
                <p className="text-text-medium">{t.benefit2Desc}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Getting Started Section */}
        <div className="bg-gradient-to-r from-accent-green-500 to-accent-blue-600 rounded-xl shadow-lg p-8 text-white text-center mb-12"> {/* New gradient */}
          <h2 className="text-3xl font-bold mb-4">{t.readyToStart}</h2>
          <p className="text-lg mb-6">{t.digitalJourneyDesc}</p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="glass-effect rounded-lg p-4"> {/* Applied glass effect */}
              <h4 className="font-semibold mb-2">Day 1-2</h4>
              <p className="text-sm">Practice with voice commands</p>
            </div>
            <div className="glass-effect rounded-lg p-4"> {/* Applied glass effect */}
              <h4 className="font-semibold mb-2">Day 3-4</h4>
              <p className="text-sm">Set up bill payment accounts</p>
            </div>
            <div className="glass-effect rounded-lg p-4"> {/* Applied glass effect */}
              <h4 className="font-semibold mb-2">Day 5-6</h4>
              <p className="text-sm">Book your first appointment</p>
            </div>
            <div className="glass-effect rounded-lg p-4"> {/* Applied glass effect */}
              <h4 className="font-semibold mb-2">Day 7</h4>
              <p className="text-sm">Check pension and feel proud!</p>
            </div>
          </div>
          <button
            onClick={() => handleQuickAction('get-started')}
            className="bg-primary-100 text-primary-800 senior-button hover:bg-primary-200"
          >
            {t.downloadApp}
          </button>
        </div>

        {/* Contact Information */}
        <div className="senior-card text-center"> {/* Using senior-card */}
          <h2 className="text-2xl font-bold text-text-dark mb-6">{t.supportAvailable}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center p-4 bg-primary-50 rounded-lg"> {/* Light primary bg */}
              <Phone className="h-8 w-8 text-primary-600 mb-2" /> {/* Primary color */}
              <h3 className="font-semibold text-text-dark">{t.callUs}</h3>
              <p className="text-primary-700 font-medium">{t.phoneNumber}</p> {/* Primary color */}
              <p className="text-text-medium text-sm">{t.callTimings}</p>
            </div>
            <div className="flex flex-col items-center p-4 bg-accent-green-50 rounded-lg"> {/* Light green bg */}
              <Mail className="h-8 w-8 text-accent-green-600 mb-2" /> {/* Accent green */}
              <h3 className="font-semibold text-text-dark">{t.whatsapp}</h3>
              <p className="text-accent-green-700 font-medium">{t.whatsappNumber}</p> {/* Accent green */}
              <p className="text-text-medium text-sm">{t.whatsappSupport}</p>
            </div>
            <div className="flex flex-col items-center p-4 bg-accent-blue-50 rounded-lg"> {/* Light blue bg */}
              <Globe className="h-8 w-8 text-accent-blue-600 mb-2" /> {/* Accent blue */}
              <h3 className="font-semibold text-text-dark">{t.website}</h3>
              <p className="text-accent-blue-700 font-medium">{t.websiteLink}</p> {/* Accent blue */}
              <p className="text-text-medium text-sm">{t.websiteTutorials}</p>
            </div>
          </div>
          <p className="mt-8 text-text-medium italic">{t.ageIsJustANumber}</p>
        </div>
      </main>
    </div>
  );
};

export default DigiDostHomepage;