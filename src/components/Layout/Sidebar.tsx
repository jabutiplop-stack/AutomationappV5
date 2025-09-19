import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import { 
  LayoutDashboard, 
  Settings, 
  Users, 
  Share2, 
  Mail, 
  LogOut 
} from 'lucide-react';

const Sidebar: React.FC = () => {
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

  const menuItems = [
    {
      title: t('dashboard'),
      path: '/dashboard',
      icon: LayoutDashboard,
      show: true,
    },
    {
      title: t('adminPanel'),
      path: '/admin',
      icon: Settings,
      show: user?.profile?.role === 'admin',
    },
    {
      title: t('userManagement'),
      path: '/admin/users',
      icon: Users,
      show: user?.profile?.role === 'admin',
    },
    {
      title: t('socialAutomation'),
      path: '/social-automation',
      icon: Share2,
      show: user?.profile?.social_automation_access || user?.profile?.role === 'admin',
    },
    {
      title: t('mailAgent'),
      path: '/mail-agent',
      icon: Mail,
      show: user?.profile?.mail_agent_access || user?.profile?.role === 'admin',
    },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white min-h-screen flex flex-col border-r border-gray-700">
      <div className="p-6">
        <h2 className="text-xl font-semibold text-purple-400">{t('customerPanel')}</h2>
      </div>

      <nav className="flex-1 px-4">
        {menuItems.map((item) => {
          if (!item.show) return null;
          
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition-all duration-300 transform hover:scale-105 ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'text-gray-300 hover:bg-gradient-to-r hover:from-gray-700 hover:to-gray-600 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4">
        <button
          onClick={handleLogout}
          className="flex items-center space-x-3 w-full px-4 py-3 text-gray-300 hover:bg-gradient-to-r hover:from-red-600 hover:to-red-700 hover:text-white rounded-lg transition-all duration-300 transform hover:scale-105"
        >
          <LogOut size={20} />
          <span>{t('logout')}</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;