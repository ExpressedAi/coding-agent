#!/bin/bash

# Quick setup script for new cloud shell sessions
echo "🚀 Setting up coding agent environment..."

# Install dependencies if not present
if ! command -v node &> /dev/null; then
    echo "Installing Node.js..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi

# Install project dependencies
echo "Installing project dependencies..."
npm install

echo "✅ Environment ready!"
echo "Run 'npm run dev' to start the development server"