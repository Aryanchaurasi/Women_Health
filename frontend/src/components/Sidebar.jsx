import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  HomeIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  UserGroupIcon,
  InboxIcon,
  UserIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline';
import { useAuthStore } from '../hooks/useAuth';

const Sidebar = () => {
  const { t } = useTranslation();
  const { logout } = useAuthStore();

  const navigation = [
    { name: t('dashboard'), href: '/', icon: HomeIcon },
    { name: t('aiChat'), href: '/ai-chat', icon: ChatBubbleLeftRightIcon },
    { name: t('healthLog'), href: '/health-log', icon: DocumentTextIcon },
    { name: t('doctors'), href: '/doctors', icon: UserGroupIcon },
    { name: t('messages'), href: '/messages', icon: InboxIcon },
    { name: t('profile'), href: '/profile', icon: UserIcon },
  ];

  return (
    <div className="flex flex-col w-64 bg-white shadow-lg">
      <div className="flex items-center justify-center h-16 px-4 bg-primary-600">
        <h1 className="text-xl font-bold text-white">SheCare</h1>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary-100 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`
            }
          >
            <item.icon className="w-5 h-5 mr-3" />
            {item.name}
          </NavLink>
        ))}
      </nav>
      
      <div className="px-4 py-4 border-t border-gray-200">
        <button
          onClick={logout}
          className="flex items-center w-full px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors"
        >
          <ArrowRightOnRectangleIcon className="w-5 h-5 mr-3" />
          {t('logout')}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;