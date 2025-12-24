import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { authAPI } from '../services/api';

const Register = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [userType, setUserType] = useState('user');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    
    try {
      const userData = {
        username: data.username,
        email: data.email,
        passwordHash: data.password,
        fullName: data.fullName,
      };

      if (userType === 'doctor') {
        userData.specialization = data.specialization;
        userData.licenseNumber = data.licenseNumber;
        await authAPI.registerDoctor(userData);
      } else {
        await authAPI.registerUser(userData);
      }
      
      navigate('/login');
    } catch (err) {
      setError(err.response?.data || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Join SheCare
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Create your account
          </p>
        </div>
        
        <div className="flex justify-center space-x-4 mb-6">
          <button
            onClick={() => setUserType('user')}
            className={`px-4 py-2 rounded-lg font-medium ${
              userType === 'user'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            User
          </button>
          <button
            onClick={() => setUserType('doctor')}
            className={`px-4 py-2 rounded-lg font-medium ${
              userType === 'doctor'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            Doctor
          </button>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
          
          <div className="space-y-4">
            <input
              {...register('fullName', { required: 'Full name is required' })}
              type="text"
              className="input-field"
              placeholder={t('fullName')}
            />
            {errors.fullName && (
              <p className="text-sm text-red-600">{errors.fullName.message}</p>
            )}

            <input
              {...register('username', { required: 'Username is required' })}
              type="text"
              className="input-field"
              placeholder={t('username')}
            />
            {errors.username && (
              <p className="text-sm text-red-600">{errors.username.message}</p>
            )}

            <input
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: 'Invalid email address'
                }
              })}
              type="email"
              className="input-field"
              placeholder={t('email')}
            />
            {errors.email && (
              <p className="text-sm text-red-600">{errors.email.message}</p>
            )}

            {userType === 'doctor' && (
              <>
                <input
                  {...register('specialization', { required: 'Specialization is required' })}
                  type="text"
                  className="input-field"
                  placeholder="Specialization"
                />
                {errors.specialization && (
                  <p className="text-sm text-red-600">{errors.specialization.message}</p>
                )}

                <input
                  {...register('licenseNumber', { required: 'License number is required' })}
                  type="text"
                  className="input-field"
                  placeholder="License Number"
                />
                {errors.licenseNumber && (
                  <p className="text-sm text-red-600">{errors.licenseNumber.message}</p>
                )}
              </>
            )}

            <input
              {...register('password', { 
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters'
                }
              })}
              type="password"
              className="input-field"
              placeholder={t('password')}
            />
            {errors.password && (
              <p className="text-sm text-red-600">{errors.password.message}</p>
            )}

            <input
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: value => value === password || 'Passwords do not match'
              })}
              type="password"
              className="input-field"
              placeholder={t('confirmPassword')}
            />
            {errors.confirmPassword && (
              <p className="text-sm text-red-600">{errors.confirmPassword.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary disabled:opacity-50"
          >
            {loading ? t('loading') : t('register')}
          </button>
          
          <div className="text-center">
            <Link
              to="/login"
              className="text-primary-600 hover:text-primary-500 text-sm"
            >
              Already have an account? {t('login')}
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;