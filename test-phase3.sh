#!/bin/bash

# Test Phase 3: React Frontend
echo "🧪 Testing Phase 3: React Frontend"
echo "=================================="
echo ""

cd react-frontend || exit 1

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Check if Laravel API is running
echo "1. Checking Laravel API connectivity..."
if curl -s -f "http://localhost:8000/api/articles/with-versions" > /dev/null; then
    echo "   ✅ Laravel API is running"
else
    echo "   ⚠️  Laravel API is not running"
    echo "   Please start it with: cd ../laravel-api && php artisan serve"
    echo "   (Frontend can still be tested, but won't load data)"
    echo ""
fi

# Check if vite config is correct
echo "2. Checking Vite configuration..."
if grep -q "localhost:8000" vite.config.js; then
    echo "   ✅ Vite proxy configured correctly"
else
    echo "   ⚠️  Vite proxy may need configuration"
fi

# Check if all required files exist
echo ""
echo "3. Checking required files..."
files=(
    "src/App.jsx"
    "src/main.jsx"
    "src/pages/Home.jsx"
    "src/pages/ArticleDetail.jsx"
    "src/components/Header.jsx"
    "src/components/ArticleCard.jsx"
    "src/services/api.js"
    "src/styles/index.css"
    "index.html"
    "package.json"
    "vite.config.js"
)

missing_files=0
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "   ✅ $file"
    else
        echo "   ❌ $file (missing)"
        missing_files=$((missing_files + 1))
    fi
done

if [ $missing_files -eq 0 ]; then
    echo ""
    echo "4. Starting development server..."
    echo "   ✅ All files present"
    echo ""
    echo "================================"
    echo "✅ Phase 3 setup complete!"
    echo ""
    echo "To start the frontend:"
    echo "  cd react-frontend"
    echo "  npm run dev"
    echo ""
    echo "The frontend will be available at: http://localhost:5173"
    echo ""
    echo "Make sure:"
    echo "1. Laravel API is running on http://localhost:8000"
    echo "2. Database is seeded with articles (php artisan db:seed)"
    echo "3. Enhanced articles exist (run Phase 2 script)"
else
    echo ""
    echo "❌ Some files are missing. Please check the file structure."
fi

cd ..

