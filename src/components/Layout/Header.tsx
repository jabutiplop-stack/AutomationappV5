import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import LanguageSwitcher from '../LanguageSwitcher';
import { Building2, LogOut } from 'lucide-react';

interface HeaderProps {
  showCustomerPanelButton?: boolean;
  showNavigation?: boolean;
}

const Header: React.FC<HeaderProps> = ({ 
  showCustomerPanelButton = true, 
  showNavigation = true 
}) => {
  const { t } = useTranslation();
  const { user, signOut } = useAuth();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <header className="bg-gray-900 shadow-lg border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors">
            <Building2 size={32} className="text-purple-400" />
            <span className="text-xl font-bold text-white">Platform</span>
          </Link>

          {/* Navigation */}
          {showNavigation && (
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                to="/"
                className={`text-gray-300 hover:text-purple-400 transition-colors font-medium ${
                  location.pathname === '/' ? 'text-purple-400 border-b-2 border-purple-400 pb-4' : ''
                }`}
              >
                {t('landingPage')}
              </Link>
              <Link
                to="/about"
                className={`text-gray-300 hover:text-purple-400 transition-colors font-medium ${
                  location.pathname === '/about' ? 'text-purple-400 border-b-2 border-purple-400 pb-4' : ''
                }`}
              >
                {t('aboutUs')}
              </Link>
              <Link
                to="/contact"
                className={`text-gray-300 hover:text-purple-400 transition-colors font-medium ${
                  location.pathname === '/contact' ? 'text-purple-400 border-b-2 border-purple-400 pb-4' : ''
                }`}
              >
                {t('contact')}
              </Link>
            </nav>
          )}

          {/* Right section */}
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            
            {user ? (
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <LogOut size={18} />
                <span>{t('logout')}</span>
              </button>
            ) : showCustomerPanelButton && (
              <Link
                to="/login"
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 font-medium transform hover:scale-105"
              >
                {t('customerPanel')}
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;