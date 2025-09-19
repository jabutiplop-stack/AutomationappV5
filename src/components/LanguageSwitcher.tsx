import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'pl' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center space-x-2 px-3 py-2 rounded-md text-gray-300 hover:text-purple-400 hover:bg-gray-800 transition-all duration-200 transform hover:scale-105"
    >
      <Globe size={20} />
      <span className="font-medium text-sm uppercase">
        {i18n.language === 'en' ? 'EN' : 'PL'}
      </span>
    </button>
  );
};

export default LanguageSwitcher;