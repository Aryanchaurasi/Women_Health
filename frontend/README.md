# SheCare Frontend

React + Vite frontend for the SheCare women's health platform.

## Features

- Modern React 18 with Vite for fast development
- Responsive, mobile-first design with Tailwind CSS
- Multilingual support (English, Spanish) with i18next
- Progressive Web App (PWA) capabilities
- Real-time messaging interface
- AI-powered health chat assistant
- Secure authentication with JWT
- Offline support with service workers

## Prerequisites

- Node.js 18+ and npm
- Backend API running on localhost:8080

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Configuration**:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Development Server**:
   ```bash
   npm run dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.jsx      # Main layout with sidebar
│   ├── Sidebar.jsx     # Navigation sidebar
│   └── Header.jsx      # Top header with user info
├── pages/              # Page components
│   ├── Login.jsx       # Authentication page
│   ├── Dashboard.jsx   # Main dashboard
│   ├── AIChat.jsx      # AI assistant chat
│   ├── HealthLog.jsx   # Health data logging
│   ├── Doctors.jsx     # Doctor directory
│   ├── Messages.jsx    # Real-time messaging
│   └── Profile.jsx     # User profile & settings
├── services/           # API and external services
│   └── api.js         # Axios configuration and API calls
├── hooks/              # Custom React hooks
│   └── useAuth.js     # Authentication state management
├── utils/              # Utility functions
└── i18n.js            # Internationalization setup
```

## Key Features

### Authentication
- Separate login flows for users and doctors
- JWT token management with automatic refresh
- Protected routes with authentication guards
- Persistent login state

### AI Integration
- Real-time chat with Azure OpenAI
- Health risk assessment
- Personalized health recommendations
- Quick question templates

### Health Management
- Symptom tracking with severity levels
- Mood and mental health logging
- Vital signs monitoring
- Menstrual cycle tracking

### Doctor Consultation
- Doctor directory with specialization filtering
- Appointment booking system
- Real-time messaging with healthcare providers
- Consultation history

### Multilingual Support
- English and Spanish translations
- Dynamic language switching
- Localized date and time formats
- RTL support ready

### PWA Features
- Offline functionality
- App-like experience on mobile
- Push notifications (when implemented)
- Installable on devices

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Styling

The app uses Tailwind CSS with a custom design system:

- **Primary Colors**: Pink/Rose theme for women's health
- **Components**: Pre-built component classes in `index.css`
- **Responsive**: Mobile-first responsive design
- **Dark Mode**: Ready for dark mode implementation

## State Management

- **Authentication**: Zustand store with persistence
- **API State**: React Query for server state
- **Local State**: React hooks for component state

## API Integration

All API calls are centralized in `services/api.js`:

- Automatic JWT token attachment
- Request/response interceptors
- Error handling and retry logic
- Type-safe API methods

## Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy dist/ folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy dist/ folder to Netlify
```

### Docker
```bash
# Build image
docker build -t shecare-frontend .

# Run container
docker run -p 3000:3000 shecare-frontend
```

## Environment Variables

- `VITE_API_BASE_URL`: Backend API URL
- `VITE_WS_URL`: WebSocket URL for real-time features

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- Code splitting with React.lazy
- Image optimization
- Service worker caching
- Bundle size optimization with Vite