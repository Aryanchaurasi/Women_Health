# SheCare Deployment Guide

This guide covers different deployment scenarios for the SheCare platform.

## Quick Start (Development)

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8.0+
- Azure OpenAI account

### Automated Setup
```bash
# Run the deployment script
./deploy.sh
```

The script will:
1. Set up the MySQL database
2. Build and start the backend
3. Build and start the frontend
4. Provide service URLs and management commands

### Manual Setup

#### 1. Database Setup
```bash
mysql -u root -p
CREATE DATABASE shecare;
mysql -u root -p shecare < database/schema.sql
```

#### 2. Backend Setup
```bash
cd backend
cp .env.example .env
# Edit .env with your configuration
./mvnw spring-boot:run
```

#### 3. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env if needed
npm run dev
```

## Production Deployment

### Docker Deployment

#### Backend Dockerfile
```dockerfile
FROM openjdk:17-jdk-slim
COPY target/shecare-backend-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app.jar"]
```

#### Frontend Dockerfile
```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
```

#### Docker Compose
```yaml
version: '3.8'
services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: shecare
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql
      - ./database/schema.sql:/docker-entrypoint-initdb.d/schema.sql

  backend:
    build: ./backend
    ports:
      - "8080:8080"
    environment:
      - DB_HOST=mysql
      - DB_USERNAME=root
      - DB_PASSWORD=rootpassword
    depends_on:
      - mysql

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  mysql_data:
```

### Cloud Deployment

#### AWS Deployment
1. **RDS MySQL**: Set up managed MySQL database
2. **Elastic Beanstalk**: Deploy Spring Boot backend
3. **S3 + CloudFront**: Host React frontend
4. **Route 53**: Configure custom domain

#### Azure Deployment
1. **Azure Database for MySQL**: Managed database
2. **Azure App Service**: Deploy Spring Boot backend
3. **Azure Static Web Apps**: Host React frontend
4. **Azure CDN**: Content delivery

#### Google Cloud Deployment
1. **Cloud SQL**: MySQL database
2. **App Engine**: Spring Boot backend
3. **Firebase Hosting**: React frontend
4. **Cloud CDN**: Content delivery

### Environment Configuration

#### Backend Environment Variables
```bash
# Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=shecare
DB_USERNAME=root
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_secure
JWT_EXPIRATION=86400000

# Azure OpenAI
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
AZURE_OPENAI_API_KEY=your_azure_openai_api_key
AZURE_OPENAI_DEPLOYMENT_NAME=gpt-35-turbo

# Security
ENCRYPTION_PASSWORD=your_encryption_password_for_sensitive_data

# Server
SERVER_PORT=8080
CORS_ALLOWED_ORIGINS=https://your-frontend-domain.com
```

#### Frontend Environment Variables
```bash
VITE_API_BASE_URL=https://your-backend-domain.com/api
VITE_WS_URL=wss://your-backend-domain.com/ws
```

## SSL/HTTPS Configuration

### Nginx Configuration
```nginx
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;

    # Frontend
    location / {
        root /usr/share/nginx/html;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api/ {
        proxy_pass http://backend:8080/api/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # WebSocket
    location /ws/ {
        proxy_pass http://backend:8080/ws/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
    }
}
```

## Monitoring and Logging

### Application Monitoring
- **Backend**: Spring Boot Actuator endpoints
- **Frontend**: Error tracking with Sentry
- **Database**: MySQL performance monitoring
- **Infrastructure**: Prometheus + Grafana

### Log Management
- **Centralized Logging**: ELK Stack (Elasticsearch, Logstash, Kibana)
- **Log Rotation**: Configure logrotate for log files
- **Error Alerting**: Set up alerts for critical errors

## Security Checklist

### Backend Security
- [ ] HTTPS enabled
- [ ] JWT secrets are secure and rotated
- [ ] Database credentials are encrypted
- [ ] Input validation on all endpoints
- [ ] Rate limiting implemented
- [ ] CORS properly configured
- [ ] Security headers configured

### Frontend Security
- [ ] HTTPS enabled
- [ ] Content Security Policy (CSP) configured
- [ ] XSS protection enabled
- [ ] Secure cookie settings
- [ ] Environment variables secured
- [ ] Dependencies regularly updated

### Database Security
- [ ] Database access restricted
- [ ] Regular backups configured
- [ ] Encryption at rest enabled
- [ ] Connection encryption enabled
- [ ] User permissions minimized

## Backup and Recovery

### Database Backup
```bash
# Daily backup
mysqldump -u root -p shecare > backup_$(date +%Y%m%d).sql

# Automated backup script
#!/bin/bash
BACKUP_DIR="/backups"
DATE=$(date +%Y%m%d_%H%M%S)
mysqldump -u root -p shecare | gzip > $BACKUP_DIR/shecare_$DATE.sql.gz
find $BACKUP_DIR -name "shecare_*.sql.gz" -mtime +7 -delete
```

### Application Backup
- Source code: Git repository with regular commits
- Configuration: Environment files backed up securely
- User uploads: Regular backup of file storage

## Performance Optimization

### Backend Optimization
- Database connection pooling
- Query optimization and indexing
- Caching with Redis
- Load balancing with multiple instances

### Frontend Optimization
- Code splitting and lazy loading
- Image optimization
- CDN for static assets
- Service worker caching

### Database Optimization
- Regular index analysis
- Query performance monitoring
- Connection pool tuning
- Read replicas for scaling

## Troubleshooting

### Common Issues

#### Backend Won't Start
1. Check Java version: `java -version`
2. Verify database connection
3. Check environment variables
4. Review application logs

#### Frontend Build Fails
1. Check Node.js version: `node -v`
2. Clear npm cache: `npm cache clean --force`
3. Delete node_modules and reinstall
4. Check for dependency conflicts

#### Database Connection Issues
1. Verify MySQL is running: `systemctl status mysql`
2. Check connection parameters
3. Test connection: `mysql -h host -u user -p`
4. Review firewall settings

#### Azure OpenAI Integration Issues
1. Verify API key and endpoint
2. Check deployment name
3. Review API quotas and limits
4. Test with curl or Postman

### Health Checks

#### Backend Health Check
```bash
curl http://localhost:8080/actuator/health
```

#### Frontend Health Check
```bash
curl http://localhost:3000/
```

#### Database Health Check
```bash
mysql -u root -p -e "SELECT 1"
```

## Support

For deployment issues:
1. Check the logs first
2. Review this documentation
3. Search existing issues
4. Create a new issue with detailed information

Remember to never commit sensitive information like API keys or passwords to version control.