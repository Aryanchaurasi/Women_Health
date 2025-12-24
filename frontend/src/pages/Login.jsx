import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { authAPI } from '../services/api';
import { useAuthStore } from '../hooks/useAuth';

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [userType, setUserType] = useState('user');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    
    try {
      const response = userType === 'user' 
        ? await authAPI.loginUser(data)
        : await authAPI.loginDoctor(data);
      
      const { token, ...userData } = response.data;
      login(userData, token);
      navigate('/');
    } catch (err) {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            SheCare
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {t('login')} to your account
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
          
          <div>
            <label htmlFor="username" className="sr-only">
              {t('username')}
            </label>
            <input
              {...register('username', { required: 'Username is required' })}
              type="text"
              className="input-field"
              placeholder={t('username')}
            />
            {errors.username && (
              <p className="mt-1 text-sm text-red-600">{errors.username.message}</p>
            )}
          </div>
          
          <div>
            <label htmlFor="password" className="sr-only">
              {t('password')}
            </label>
            <input
              {...register('password', { required: 'Password is required' })}
              type="password"
              className="input-field"
              placeholder={t('password')}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
            )}
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50"
            >
              {loading ? t('loading') : t('login')}
            </button>
          </div>
          
          <div className="text-center">
            <Link
              to="/register"
              className="text-primary-600 hover:text-primary-500 text-sm"
            >
              Don't have an account? {t('register')}
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;