#!/bin/bash

# Test Phase 2: NodeJS Script
echo "🧪 Testing Phase 2: NodeJS Article Enhancement"
echo "=============================================="
echo ""

cd nodejs-script || exit 1

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found. Creating from .env.example..."
    if [ -f ".env.example" ]; then
        cp .env.example .env
        echo "   ✅ Created .env file"
        echo "   ⚠️  Please edit .env and add your OPENAI_API_KEY (optional)"
    else
        echo "   Creating basic .env file..."
        cat > .env << EOF
LARAVEL_API_URL=http://localhost:8000/api
OPENAI_API_KEY=
GOOGLE_API_KEY=
GOOGLE_CSE_ID=
EOF
        echo "   ✅ Created .env file"
    fi
    echo ""
fi

# Check if Laravel API is running
echo "1. Checking Laravel API connectivity..."
if curl -s -f "http://localhost:8000/api/articles/latest" > /dev/null; then
    echo "   ✅ Laravel API is running"
else
    echo "   ❌ Laravel API is not running"
    echo "   Please start it with: cd ../laravel-api && php artisan serve"
    exit 1
fi

echo ""
echo "2. Running NodeJS enhancement script..."
echo "   (This may take a few minutes...)"
echo ""

# Run the script
npm start

EXIT_CODE=$?

echo ""
if [ $EXIT_CODE -eq 0 ]; then
    echo "================================"
    echo "✅ Phase 2 test complete!"
    echo ""
    echo "The script has:"
    echo "1. ✅ Fetched latest article from Laravel API"
    echo "2. ✅ Searched for competitor articles"
    echo "3. ✅ Scraped competitor content"
    echo "4. ✅ Enhanced article using LLM"
    echo "5. ✅ Published enhanced version"
    echo ""
    echo "Check the Laravel API to see the enhanced article!"
else
    echo "================================"
    echo "❌ Phase 2 test failed with exit code: $EXIT_CODE"
    echo ""
    echo "Common issues:"
    echo "- Laravel API not running"
    echo "- No articles in database (run: php artisan db:seed)"
    echo "- OpenAI API key not set (optional, will use basic enhancement)"
    echo "- Network issues with scraping"
fi

cd ..

