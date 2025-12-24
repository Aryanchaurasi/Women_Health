#!/bin/bash

# SheCare Deployment Script
echo "🚀 Starting SheCare deployment..."

# Check if required tools are installed
command -v node >/dev/null 2>&1 || { echo "❌ Node.js is required but not installed. Aborting." >&2; exit 1; }
command -v java >/dev/null 2>&1 || { echo "❌ Java is required but not installed. Aborting." >&2; exit 1; }
command -v mysql >/dev/null 2>&1 || { echo "❌ MySQL is required but not installed. Aborting." >&2; exit 1; }

# Setup database
echo "📊 Setting up database..."
if [ -f "database/schema.sql" ]; then
    mysql -u root -p < database/schema.sql
    echo "✅ Database schema created"
else
    echo "❌ Database schema file not found"
    exit 1
fi

# Setup backend
echo "🔧 Setting up backend..."
cd backend

if [ ! -f ".env" ]; then
    echo "⚠️  Creating .env file from template..."
    cp .env.example .env
    echo "📝 Please edit backend/.env with your configuration"
    read -p "Press enter to continue after editing .env file..."
fi

echo "📦 Building backend..."
if command -v mvn >/dev/null 2>&1; then
    mvn clean install
    if [ $? -eq 0 ]; then
        echo "✅ Backend built successfully"
    else
        echo "❌ Backend build failed"
        exit 1
    fi
    
    # Start backend in background
    echo "🚀 Starting backend server..."
    nohup mvn spring-boot:run > backend.log 2>&1 &
else
    echo "❌ Maven not found. Please install Maven first."
    exit 1
fi
BACKEND_PID=$!
echo "Backend started with PID: $BACKEND_PID"

cd ..

# Setup frontend
echo "🎨 Setting up frontend..."
cd frontend

if [ ! -f ".env" ]; then
    echo "⚠️  Creating .env file from template..."
    cp .env.example .env
fi

echo "📦 Installing frontend dependencies..."
npm install
if [ $? -eq 0 ]; then
    echo "✅ Frontend dependencies installed"
else
    echo "❌ Frontend dependency installation failed"
    exit 1
fi

echo "🏗️  Building frontend..."
npm run build
if [ $? -eq 0 ]; then
    echo "✅ Frontend built successfully"
else
    echo "❌ Frontend build failed"
    exit 1
fi

# Start frontend
echo "🚀 Starting frontend server..."
npm run preview &
FRONTEND_PID=$!
echo "Frontend started with PID: $FRONTEND_PID"

cd ..

echo "🎉 SheCare deployment completed!"
echo ""
echo "📋 Service Information:"
echo "   Backend:  http://localhost:8080"
echo "   Frontend: http://localhost:4173"
echo "   Database: MySQL on localhost:3306"
echo ""
echo "📝 Process IDs:"
echo "   Backend PID:  $BACKEND_PID"
echo "   Frontend PID: $FRONTEND_PID"
echo ""
echo "🛑 To stop services:"
echo "   kill $BACKEND_PID $FRONTEND_PID"
echo ""
echo "📊 Logs:"
echo "   Backend:  tail -f backend/backend.log"
echo "   Frontend: Check terminal output"

# Save PIDs for easy cleanup
echo "$BACKEND_PID" > .backend.pid
echo "$FRONTEND_PID" > .frontend.pid

echo ""
echo "✨ SheCare is now running! Visit http://localhost:4173 to get started."