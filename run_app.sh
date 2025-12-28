#!/bin/bash

# Script to run the cyberlinse project with all necessary environment variables

export DATABASE_URL=postgresql://postgres:postgres@localhost/cyberlinse_dev
export NODE_ENV=development

# Kill any existing process on port 5000
lsof -ti :5000 | xargs kill -9 2>/dev/null || true
sleep 1

# Start the development server
cd /home/noone/Documents/CHFI/cyberlinse

# Show the clickable link before starting
echo ""
echo "================================"
echo "🚀 Starting Cyberlinse Project..."
echo "================================"
echo ""
echo "Click to open: http://localhost:5000"
echo ""
echo "Server starting..."
echo ""

npm run dev
