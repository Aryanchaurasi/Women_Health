# SheCare Backend

Spring Boot backend for the SheCare women's health platform.

## Features

- JWT-based authentication for users and doctors
- Azure OpenAI integration for AI health assistance
- RESTful APIs for health logging, appointments, and messaging
- Real-time WebSocket messaging
- Role-based access control
- MySQL database integration
- Input validation and security

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+
- Azure OpenAI account and API key

## Setup

1. **Database Setup**:
   ```bash
   # Create MySQL database
   mysql -u root -p
   CREATE DATABASE shecare;
   
   # Run schema
   mysql -u root -p shecare < ../database/schema.sql
   ```

2. **Environment Configuration**:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Build and Run**:
   ```bash
   ./mvnw clean install
   ./mvnw spring-boot:run
   ```

## API Endpoints

### Authentication
- `POST /api/auth/user/login` - User login
- `POST /api/auth/doctor/login` - Doctor login
- `POST /api/auth/user/register` - User registration
- `POST /api/auth/doctor/register` - Doctor registration

### AI Services
- `POST /api/ai/ask` - Ask AI assistant
- `POST /api/ai/detect-risk` - Health risk detection
- `POST /api/ai/health-chat` - Health consultation chat

### Health Management
- `POST /api/health/log` - Log health data
- `GET /api/health/logs/{userId}` - Get health logs
- `GET /api/health/risk/{userId}/{type}` - Get risk assessment

### Doctor Services
- `GET /api/doctors` - List all doctors
- `GET /api/doctors/specialization/{spec}` - Doctors by specialization
- `POST /api/appointments` - Book appointment
- `GET /api/appointments/user/{userId}` - User appointments

### Messaging
- `POST /api/chat/send` - Send message
- `GET /api/chat/messages/{userId}/{receiverId}` - Get messages
- `GET /api/chat/list/{userId}` - Get chat list

## Security

- All endpoints except `/auth/**` require JWT authentication
- Role-based access control (USER, DOCTOR)
- Input validation on all endpoints
- CORS configuration for frontend integration
- Encrypted sensitive data storage

## Configuration

Key configuration properties in `application.yml`:

```yaml
# Database
spring.datasource.url: MySQL connection string
spring.datasource.username: Database username
spring.datasource.password: Database password

# JWT
jwt.secret: JWT signing secret
jwt.expiration: Token expiration time

# Azure OpenAI
azure.openai.endpoint: Azure OpenAI endpoint
azure.openai.api-key: Azure OpenAI API key
azure.openai.deployment-name: Model deployment name
```

## Development

### Running Tests
```bash
./mvnw test
```

### Building for Production
```bash
./mvnw clean package -Pprod
```

### Docker Support
```bash
# Build image
docker build -t shecare-backend .

# Run container
docker run -p 8080:8080 --env-file .env shecare-backend
```

## Monitoring

- Health check endpoint: `/actuator/health`
- Application metrics: `/actuator/metrics`
- Logging configured for production use