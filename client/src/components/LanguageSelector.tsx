import { useState } from 'react';
import { useI18n, LANGUAGES, Language } from '../lib/i18n';

export default function LanguageSelector() {
  const { language, setLanguage } = useI18n();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 left-4 z-50">
      {isOpen && (
        <div className="absolute bottom-full mb-2 bg-white rounded-lg shadow-2xl border-2 border-gray-300 overflow-hidden">
          {(Object.keys(LANGUAGES) as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => {
                setLanguage(lang);
                setIsOpen(false);
              }}
              className={`w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors flex items-center gap-2 ${
                language === lang ? 'bg-blue-100 font-bold' : ''
              }`}
            >
              <span className="text-2xl">{LANGUAGES[lang].flag}</span>
              <span className="text-sm">{LANGUAGES[lang].name}</span>
            </button>
          ))}
        </div>
      )}
      
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white hover:bg-gray-100 border-2 border-gray-300 rounded-lg px-4 py-3 shadow-lg transition-all flex items-center gap-2"
      >
        <span className="text-2xl">{LANGUAGES[language].flag}</span>
        <span className="text-sm font-semibold">{LANGUAGES[language].name}</span>
      </button>
    </div>
  );
}
