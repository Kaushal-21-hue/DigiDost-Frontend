const LanguageSettingsPage = () => (
  <div className="space-y-6">
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.languageSettings}</h2>

      <div className="space-y-4">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`w-full p-4 rounded-lg border-2 text-left transition-colors ${language === lang.code
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
              }`}
          >
            <div className="flex items-center space-x-4">
              <span className="text-2xl">{lang.flag}</span>
              <span className="text-lg font-medium text-gray-800">{lang.name}</span>
              {language === lang.code && (
                <CheckCircle className="text-blue-500 ml-auto" size={24} />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  </div>
);
export default LanguageSettingsPage;