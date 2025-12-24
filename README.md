# SheCare - Women's Digital Health Platform

A secure, multilingual digital health platform empowering women to manage their physical, reproductive, and mental health.

## Features

- AI-powered chat assistant using Azure OpenAI
- Smart risk detection for anemia, PCOS, and pregnancy
- Mood and mental health tracking
- Real-time messaging with doctors and peer support
- Full authentication system (users and doctors)
- Multilingual support with offline capabilities
- End-to-end encrypted messaging
- Privacy-focused with data consent management

## Tech Stack

- **Frontend**: React + Vite, i18n, Service Workers (PWA)
- **Backend**: Spring Boot (Java), WebSocket
- **Database**: MySQL
- **AI**: Azure OpenAI API integration
- **Authentication**: JWT-based with role separation

## Project Structure

```
shecare/
├── backend/          # Spring Boot application
├── frontend/         # React + Vite application
├── database/         # MySQL schema and scripts
└── docs/            # Documentation
```

## Quick Start

1. **Database Setup**:
   ```bash
   cd database
   mysql -u root -p < schema.sql
   ```

2. **Backend Setup**:
   ```bash
   cd backend
   cp .env.example .env
   # Configure your environment variables
   ./mvnw spring-boot:run
   ```

3. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   # Configure your environment variables
   npm run dev
   ```

## Environment Variables

### Backend (.env)
- `AZURE_OPENAI_ENDPOINT`: Your Azure OpenAI endpoint
- `AZURE_OPENAI_API_KEY`: Your Azure OpenAI API key
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USERNAME`, `DB_PASSWORD`: MySQL configuration
- `JWT_SECRET`: Secret key for JWT tokens

### Frontend (.env)
- `VITE_API_BASE_URL`: Backend API URL (default: http://localhost:8080)

## Security Features

- HTTPS enforcement
- JWT-based authentication
- Role-based access control
- Input validation and sanitization
- Encrypted sensitive data storage
- End-to-end encrypted messaging
- Comprehensive consent management

## Deployment

See individual README files in backend/ and frontend/ directories for detailed deployment instructions.