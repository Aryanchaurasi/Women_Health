import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PlusIcon } from '@heroicons/react/24/outline';

const HealthLog = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('symptoms');

  const tabs = [
    { id: 'symptoms', name: t('symptoms') },
    { id: 'mood', name: t('mood') },
    { id: 'vitals', name: t('vitals') },
    { id: 'menstrual', name: t('menstrual') },
  ];

  const mockData = {
    symptoms: [
      { date: '2024-01-15', type: 'Headache', severity: 'Medium', notes: 'Stress-related' },
      { date: '2024-01-14', type: 'Fatigue', severity: 'Low', notes: 'After workout' },
    ],
    mood: [
      { date: '2024-01-15', rating: 7, notes: 'Feeling good today' },
      { date: '2024-01-14', rating: 5, notes: 'Bit stressed with work' },
    ],
    vitals: [
      { date: '2024-01-15', type: 'Blood Pressure', value: '120/80', unit: 'mmHg' },
      { date: '2024-01-14', type: 'Weight', value: '65', unit: 'kg' },
    ],
    menstrual: [
      { date: '2024-01-10', phase: 'Menstruation', flow: 'Medium', symptoms: 'Cramps' },
      { date: '2024-01-05', phase: 'Ovulation', symptoms: 'None' },
    ],
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">{t('healthLog')}</h1>
        <button className="btn-primary flex items-center space-x-2">
          <PlusIcon className="w-5 h-5" />
          <span>Add Entry</span>
        </button>
      </div>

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

        {/* Content */}
        <div className="p-6">
          {activeTab === 'symptoms' && (
            <div className="space-y-4">
              {mockData.symptoms.map((entry, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-gray-900">{entry.type}</h3>
                      <p className="text-sm text-gray-600">{entry.date}</p>
                      <p className="text-sm text-gray-600">Severity: {entry.severity}</p>
                      {entry.notes && <p className="text-sm text-gray-500 mt-1">{entry.notes}</p>}
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      entry.severity === 'High' ? 'bg-red-100 text-red-800' :
                      entry.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {entry.severity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'mood' && (
            <div className="space-y-4">
              {mockData.mood.map((entry, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-gray-900">Mood Rating</h3>
                      <p className="text-sm text-gray-600">{entry.date}</p>
                      <p className="text-sm text-gray-600">Rating: {entry.rating}/10</p>
                      {entry.notes && <p className="text-sm text-gray-500 mt-1">{entry.notes}</p>}
                    </div>
                    <div className="flex items-center space-x-1">
                      {[...Array(10)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded-full ${
                            i < entry.rating ? 'bg-primary-500' : 'bg-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'vitals' && (
            <div className="space-y-4">
              {mockData.vitals.map((entry, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-gray-900">{entry.type}</h3>
                      <p className="text-sm text-gray-600">{entry.date}</p>
                      <p className="text-lg font-semibold text-primary-600">
                        {entry.value} {entry.unit}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'menstrual' && (
            <div className="space-y-4">
              {mockData.menstrual.map((entry, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-gray-900">{entry.phase}</h3>
                      <p className="text-sm text-gray-600">{entry.date}</p>
                      {entry.flow && <p className="text-sm text-gray-600">Flow: {entry.flow}</p>}
                      {entry.symptoms && <p className="text-sm text-gray-500">Symptoms: {entry.symptoms}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HealthLog;