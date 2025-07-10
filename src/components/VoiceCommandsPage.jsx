const VoiceCommandsPage = () => (
  <div className="space-y-6">
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.voiceCommands}</h2>

      <div className="text-center space-y-6">
        <div className={`p-8 rounded-2xl ${isListening ? 'bg-red-50' : 'bg-green-50'}`}>
          <div className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center ${isListening ? 'bg-red-500' : 'bg-green-500'
            }`}>
            {isListening ? (
              <MicOff size={48} className="text-white" />
            ) : (
              <Mic size={48} className="text-white" />
            )}
          </div>
          <h3 className="text-xl font-bold text-gray-800 mt-4">
            {isListening ? t.listening : t.voiceInactive}
          </h3>
          {voiceText && (
            <p className="text-gray-600 mt-2">"{voiceText}"</p>
          )}
        </div>

        <button
          onClick={startListening}
          disabled={isListening}
          className={`px-8 py-4 rounded-lg font-medium text-lg ${isListening
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
        >
          {isListening ? t.processing : t.startListening}
        </button>

        <div className="bg-gray-50 p-6 rounded-lg text-left">
          <h4 className="font-semibold text-gray-800 mb-3">Voice Commands:</h4>
          <ul className="space-y-2 text-gray-600">
            <li>• "Go to home"</li>
            <li>• "Check pension"</li>
            <li>• "Pay bills"</li>
            <li>• "Book doctor"</li>
            <li>• "Show bill payments"</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);
export default VoiceCommandsPage;