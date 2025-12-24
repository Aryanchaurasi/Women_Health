import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../hooks/useAuth';
import {
  HeartIcon,
  ChatBubbleLeftRightIcon,
  CalendarIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuthStore();

  const quickActions = [
    {
      name: t('aiChat'),
      description: 'Get instant health advice',
      icon: ChatBubbleLeftRightIcon,
      href: '/ai-chat',
      color: 'bg-blue-500',
    },
    {
      name: t('healthLog'),
      description: 'Track your health data',
      icon: DocumentTextIcon,
      href: '/health-log',
      color: 'bg-green-500',
    },
    {
      name: t('doctors'),
      description: 'Find and consult doctors',
      icon: HeartIcon,
      href: '/doctors',
      color: 'bg-purple-500',
    },
    {
      name: 'Appointments',
      description: 'Manage your appointments',
      icon: CalendarIcon,
      href: '/appointments',
      color: 'bg-orange-500',
    },
  ];

  const healthStats = [
    { name: 'Health Score', value: '85%', change: '+2%', color: 'text-green-600' },
    { name: 'Mood Rating', value: '7.2/10', change: '+0.5', color: 'text-blue-600' },
    { name: 'Sleep Quality', value: '6.8h', change: '+0.3h', color: 'text-purple-600' },
    { name: 'Activity Level', value: '8,432', change: '+1,234', color: 'text-orange-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          {t('welcome')}, {user?.fullName}!
        </h1>
        <p className="text-primary-100">
          Take control of your health journey with personalized insights and AI-powered guidance.
        </p>
      </div>

      {/* Health Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {healthStats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`text-sm font-medium ${stat.color}`}>
                {stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action) => (
            <a
              key={action.name}
              href={action.href}
              className="card hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex items-center">
                <div className={`${action.color} p-3 rounded-lg`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <div className="ml-4">
                  <h3 className="text-sm font-medium text-gray-900">{action.name}</h3>
                  <p className="text-sm text-gray-500">{action.description}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('recentActivity')}</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Logged mood: Happy (2 hours ago)</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">AI consultation completed (1 day ago)</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Health assessment: Low risk (3 days ago)</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('upcomingAppointments')}</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-900">Dr. Sarah Smith</p>
                <p className="text-sm text-gray-500">Gynecology Consultation</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">Tomorrow</p>
                <p className="text-sm text-gray-500">2:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;