#!/bin/bash

# BeyondChats Assignment - Quick Start Script
# This script helps you quickly set up and test the project

set -e

echo "🚀 BeyondChats Assignment - Quick Start"
echo "========================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check prerequisites
echo "📋 Checking prerequisites..."
echo ""

# Check PHP
if command -v php &> /dev/null; then
    PHP_VERSION=$(php -v | head -n 1 | cut -d " " -f 2 | cut -c 1-3)
    echo -e "${GREEN}✅ PHP found: $PHP_VERSION${NC}"
else
    echo -e "${RED}❌ PHP not found. Please install PHP 8.1+${NC}"
    exit 1
fi

# Check Composer
if command -v composer &> /dev/null; then
    echo -e "${GREEN}✅ Composer found${NC}"
else
    echo -e "${RED}❌ Composer not found. Please install Composer${NC}"
    exit 1
fi

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✅ Node.js found: $NODE_VERSION${NC}"
else
    echo -e "${RED}❌ Node.js not found. Please install Node.js 18+${NC}"
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    echo -e "${GREEN}✅ npm found${NC}"
else
    echo -e "${RED}❌ npm not found${NC}"
    exit 1
fi

# Check MySQL
if command -v mysql &> /dev/null; then
    echo -e "${GREEN}✅ MySQL client found${NC}"
else
    echo -e "${YELLOW}⚠️  MySQL client not found. Make sure MySQL server is running${NC}"
fi

echo ""
echo "========================================"
echo ""

# Ask what to set up
echo "What would you like to set up?"
echo "1) Laravel API only"
echo "2) NodeJS Script only"
echo "3) React Frontend only"
echo "4) All components"
echo ""
read -p "Enter choice (1-4): " choice

case $choice in
    1)
        echo ""
        echo "🔧 Setting up Laravel API..."
        cd laravel-api
        
        if [ ! -f "vendor/autoload.php" ]; then
            echo "Installing Composer dependencies..."
            composer install
        fi
        
        if [ ! -f ".env" ]; then
            echo "Creating .env file..."
            cp .env.example .env
            php artisan key:generate
            echo ""
            echo -e "${YELLOW}⚠️  Please edit .env file with your database credentials${NC}"
            echo "Then run: php artisan migrate && php artisan db:seed"
        fi
        
        echo ""
        echo -e "${GREEN}✅ Laravel API setup complete!${NC}"
        echo "Run: php artisan serve"
        ;;
    
    2)
        echo ""
        echo "🔧 Setting up NodeJS Script..."
        cd nodejs-script
        
        if [ ! -d "node_modules" ]; then
            echo "Installing npm dependencies..."
            npm install
        fi
        
        if [ ! -f ".env" ]; then
            echo "Creating .env file..."
            cp .env.example .env
            echo ""
            echo -e "${YELLOW}⚠️  Please edit .env file with your API keys${NC}"
        fi
        
        echo ""
        echo -e "${GREEN}✅ NodeJS Script setup complete!${NC}"
        echo "Run: npm start"
        ;;
    
    3)
        echo ""
        echo "🔧 Setting up React Frontend..."
        cd react-frontend
        
        if [ ! -d "node_modules" ]; then
            echo "Installing npm dependencies..."
            npm install
        fi
        
        if [ ! -f ".env" ]; then
            echo "Creating .env file..."
            cp .env.example .env
        fi
        
        echo ""
        echo -e "${GREEN}✅ React Frontend setup complete!${NC}"
        echo "Run: npm run dev"
        ;;
    
    4)
        echo ""
        echo "🔧 Setting up all components..."
        
        # Laravel
        echo ""
        echo "1/3 Setting up Laravel API..."
        cd laravel-api
        if [ ! -f "vendor/autoload.php" ]; then
            composer install
        fi
        if [ ! -f ".env" ]; then
            cp .env.example .env
            php artisan key:generate
        fi
        cd ..
        
        # NodeJS
        echo ""
        echo "2/3 Setting up NodeJS Script..."
        cd nodejs-script
        if [ ! -d "node_modules" ]; then
            npm install
        fi
        if [ ! -f ".env" ]; then
            cp .env.example .env
        fi
        cd ..
        
        # React
        echo ""
        echo "3/3 Setting up React Frontend..."
        cd react-frontend
        if [ ! -d "node_modules" ]; then
            npm install
        fi
        if [ ! -f ".env" ]; then
            cp .env.example .env
        fi
        cd ..
        
        echo ""
        echo -e "${GREEN}✅ All components setup complete!${NC}"
        echo ""
        echo "Next steps:"
        echo "1. Configure database in laravel-api/.env"
        echo "2. Run: cd laravel-api && php artisan migrate && php artisan db:seed"
        echo "3. Start Laravel: php artisan serve"
        echo "4. Start React: cd react-frontend && npm run dev"
        echo "5. (Optional) Run NodeJS script: cd nodejs-script && npm start"
        ;;
    
    *)
        echo -e "${RED}Invalid choice${NC}"
        exit 1
        ;;
esac

echo ""
echo "📖 For detailed instructions, see TESTING_GUIDE.md"

