import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StarIcon, CalendarIcon } from '@heroicons/react/24/solid';

const Doctors = () => {
  const { t } = useTranslation();
  const [selectedSpecialization, setSelectedSpecialization] = useState('all');

  const specializations = [
    { id: 'all', name: 'All Specializations' },
    { id: 'gynecology', name: 'Gynecology' },
    { id: 'endocrinology', name: 'Endocrinology' },
    { id: 'psychiatry', name: 'Psychiatry' },
    { id: 'dermatology', name: 'Dermatology' },
  ];

  const mockDoctors = [
    {
      id: 1,
      name: 'Dr. Sarah Smith',
      specialization: 'Gynecology',
      rating: 4.8,
      reviews: 124,
      fee: 150,
      bio: 'Experienced gynecologist specializing in women\'s reproductive health and PCOS management.',
      availability: 'Available today',
      image: '/api/placeholder/100/100'
    },
    {
      id: 2,
      name: 'Dr. Priya Patel',
      specialization: 'Endocrinology',
      rating: 4.9,
      reviews: 89,
      fee: 200,
      bio: 'Specialist in hormonal disorders, diabetes, and metabolic conditions affecting women.',
      availability: 'Next available: Tomorrow',
      image: '/api/placeholder/100/100'
    },
    {
      id: 3,
      name: 'Dr. Maria Rodriguez',
      specialization: 'Psychiatry',
      rating: 4.7,
      reviews: 156,
      fee: 180,
      bio: 'Mental health specialist focusing on women\'s psychological well-being and postpartum care.',
      availability: 'Available today',
      image: '/api/placeholder/100/100'
    },
  ];

  const filteredDoctors = selectedSpecialization === 'all' 
    ? mockDoctors 
    : mockDoctors.filter(doctor => 
        doctor.specialization.toLowerCase() === selectedSpecialization
      );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{t('doctors')}</h1>
        <p className="text-gray-600">Find and consult with qualified healthcare professionals</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Filter by Specialization</h3>
        <div className="flex flex-wrap gap-2">
          {specializations.map((spec) => (
            <button
              key={spec.id}
              onClick={() => setSelectedSpecialization(spec.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedSpecialization === spec.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {spec.name}
            </button>
          ))}
        </div>
      </div>

      {/* Doctors List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <div key={doctor.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-semibold text-lg">
                    {doctor.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
                  <p className="text-sm text-gray-600">{doctor.specialization}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <StarIcon className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm text-gray-600">
                      {doctor.rating} ({doctor.reviews} reviews)
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-4">{doctor.bio}</p>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-500">Consultation Fee</p>
                  <p className="text-lg font-semibold text-gray-900">${doctor.fee}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Availability</p>
                  <p className={`text-sm font-medium ${
                    doctor.availability.includes('today') 
                      ? 'text-green-600' 
                      : 'text-orange-600'
                  }`}>
                    {doctor.availability}
                  </p>
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center space-x-2">
                  <CalendarIcon className="w-4 h-4" />
                  <span>Book Appointment</span>
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  Message
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No doctors found for the selected specialization.</p>
        </div>
      )}
    </div>
  );
};

export default Doctors;