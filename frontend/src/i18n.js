import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      dashboard: 'Dashboard',
      aiChat: 'AI Assistant',
      healthLog: 'Health Log',
      doctors: 'Doctors',
      messages: 'Messages',
      profile: 'Profile',
      settings: 'Settings',
      logout: 'Logout',
      
      // Auth
      login: 'Login',
      register: 'Register',
      username: 'Username',
      email: 'Email',
      password: 'Password',
      fullName: 'Full Name',
      confirmPassword: 'Confirm Password',
      
      // Dashboard
      welcome: 'Welcome to SheCare',
      todayHealth: 'Today\'s Health',
      recentActivity: 'Recent Activity',
      upcomingAppointments: 'Upcoming Appointments',
      
      // AI Chat
      askAI: 'Ask AI Assistant',
      typeMessage: 'Type your health question...',
      send: 'Send',
      
      // Health
      symptoms: 'Symptoms',
      mood: 'Mood',
      vitals: 'Vitals',
      menstrual: 'Menstrual Cycle',
      
      // Common
      save: 'Save',
      cancel: 'Cancel',
      edit: 'Edit',
      delete: 'Delete',
      loading: 'Loading...',
      error: 'Error occurred'
    }
  },
  es: {
    translation: {
      // Navigation
      dashboard: 'Panel',
      aiChat: 'Asistente IA',
      healthLog: 'Registro de Salud',
      doctors: 'Doctores',
      messages: 'Mensajes',
      profile: 'Perfil',
      settings: 'Configuración',
      logout: 'Cerrar Sesión',
      
      // Auth
      login: 'Iniciar Sesión',
      register: 'Registrarse',
      username: 'Usuario',
      email: 'Correo',
      password: 'Contraseña',
      fullName: 'Nombre Completo',
      confirmPassword: 'Confirmar Contraseña',
      
      // Dashboard
      welcome: 'Bienvenida a SheCare',
      todayHealth: 'Salud de Hoy',
      recentActivity: 'Actividad Reciente',
      upcomingAppointments: 'Próximas Citas',
      
      // AI Chat
      askAI: 'Preguntar a IA',
      typeMessage: 'Escribe tu pregunta de salud...',
      send: 'Enviar',
      
      // Health
      symptoms: 'Síntomas',
      mood: 'Estado de Ánimo',
      vitals: 'Signos Vitales',
      menstrual: 'Ciclo Menstrual',
      
      // Common
      save: 'Guardar',
      cancel: 'Cancelar',
      edit: 'Editar',
      delete: 'Eliminar',
      loading: 'Cargando...',
      error: 'Error ocurrido'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;