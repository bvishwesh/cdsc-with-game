#!/bin/bash

echo "🚀 CampusCart Development Setup"
echo "================================"
echo

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Check if MongoDB is running
echo "🔍 Checking MongoDB connection..."
if ! nc -z localhost 27017 2>/dev/null; then
    echo "❌ MongoDB is not running on localhost:27017"
    echo "Please start MongoDB first:"
    echo "  - Windows: Start MongoDB service or run 'mongod'"
    echo "  - macOS: brew services start mongodb-community"
    echo "  - Linux: sudo systemctl start mongod"
    exit 1
fi

echo "✅ MongoDB is running"

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd cdsc
npm install

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd server
npm install
cd ..

# Seed the database
echo "🌱 Seeding database..."
cd server
node seedData.js
cd ..

echo
echo "🎉 Setup complete!"
echo
echo "To start the development servers:"
echo "1. Backend: cd server && npm run dev"
echo "2. Frontend: npm run dev"
echo
echo "Or use the batch script: start-dev.bat"
echo
echo "URLs:"
echo "  Frontend: http://localhost:3001"
echo "  Backend:  http://localhost:5000"
echo "  Health:   http://localhost:5000/api/health"
