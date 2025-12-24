import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../hooks/useAuth';
import { CameraIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

const Profile = () => {
  const { t } = useTranslation();
  const { user, updateUser } = useAuthStore();
  const [activeTab, setActiveTab] = useState('profile');
  const [editing, setEditing] = useState(false);

  const tabs = [
    { id: 'profile', name: 'Profile' },
    { id: 'privacy', name: 'Privacy & Consent' },
    { id: 'settings', name: 'Settings' },
  ];

  const consentTypes = [
    {
      id: 'data_sharing',
      title: 'Data Sharing',
      description: 'Allow sharing of anonymized health data for research purposes',
      enabled: true
    },
    {
      id: 'ai_analysis',
      title: 'AI Analysis',
      description: 'Enable AI-powered health insights and recommendations',
      enabled: true
    },
    {
      id: 'doctor_access',
      title: 'Doctor Access',
      description: 'Allow doctors to access your health logs during consultations',
      enabled: true
    },
    {
      id: 'marketing',
      title: 'Marketing Communications',
      description: 'Receive health tips and platform updates via email',
      enabled: false
    }
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">{t('profile')}</h1>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Profile Picture */}
              <div className="flex items-center space-x-6">
                <div className="relative">
                  <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-semibold text-primary-600">
                      {user?.fullName?.charAt(0)}
                    </span>
                  </div>
                  <button className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg border border-gray-200">
                    <CameraIcon className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{user?.fullName}</h3>
                  <p className="text-sm text-gray-500">@{user?.username}</p>
                </div>
              </div>

              {/* Profile Form */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    defaultValue={user?.fullName}
                    disabled={!editing}
                    className="input-field disabled:bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue={user?.email}
                    disabled={!editing}
                    className="input-field disabled:bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    disabled={!editing}
                    className="input-field disabled:bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    disabled={!editing}
                    className="input-field disabled:bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Emergency Contact
                  </label>
                  <input
                    type="text"
                    placeholder="Emergency contact name and phone"
                    disabled={!editing}
                    className="input-field disabled:bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Language
                  </label>
                  <select
                    defaultValue={user?.language || 'en'}
                    disabled={!editing}
                    className="input-field disabled:bg-gray-50"
                  >
                    <option value="en">English</option>
                    <option value="es">Español</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                {editing ? (
                  <>
                    <button
                      onClick={() => setEditing(false)}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                    <button className="btn-primary">Save Changes</button>
                  </>
                ) : (
                  <button
                    onClick={() => setEditing(true)}
                    className="btn-primary"
                  >
                    Edit Profile
                  </button>
                )}
              </div>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="space-y-6">
              <div className="flex items-center space-x-2 mb-4">
                <ShieldCheckIcon className="w-6 h-6 text-primary-600" />
                <h3 className="text-lg font-medium text-gray-900">Privacy & Consent Management</h3>
              </div>
              
              <p className="text-sm text-gray-600 mb-6">
                Manage your data sharing preferences and consent settings. You can update these at any time.
              </p>

              <div className="space-y-4">
                {consentTypes.map((consent) => (
                  <div key={consent.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">{consent.title}</h4>
                      <p className="text-sm text-gray-500">{consent.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked={consent.enabled}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                ))}
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="text-sm font-medium text-yellow-800 mb-2">Data Retention</h4>
                <p className="text-sm text-yellow-700">
                  Your health data is encrypted and stored securely. You can request data deletion at any time by contacting support.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Notification Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">Health Reminders</h4>
                      <p className="text-sm text-gray-500">Get reminders for health logging and medications</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">Appointment Notifications</h4>
                      <p className="text-sm text-gray-500">Receive notifications about upcoming appointments</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">AI Insights</h4>
                      <p className="text-sm text-gray-500">Get personalized health insights from AI analysis</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Security</h3>
                <div className="space-y-3">
                  <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    Change Password
                  </button>
                  <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    Two-Factor Authentication
                  </button>
                  <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    Active Sessions
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4 text-red-600">Danger Zone</h3>
                <button className="w-full text-left p-3 border border-red-200 rounded-lg hover:bg-red-50 text-red-600">
                  Delete Account
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;