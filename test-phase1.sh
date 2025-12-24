#!/bin/bash

# Test Phase 1: Laravel API
echo "🧪 Testing Phase 1: Laravel API"
echo "================================"
echo ""

API_URL="http://localhost:8000/api"

# Test 1: Check if API is running
echo "1. Testing API connectivity..."
if curl -s -f "$API_URL/articles" > /dev/null; then
    echo "   ✅ API is running"
else
    echo "   ❌ API is not running. Please start Laravel server:"
    echo "      cd laravel-api && php artisan serve"
    exit 1
fi

# Test 2: Get all articles
echo ""
echo "2. Testing GET /articles..."
response=$(curl -s "$API_URL/articles")
if echo "$response" | grep -q "success"; then
    echo "   ✅ GET /articles works"
    article_count=$(echo "$response" | grep -o '"id"' | wc -l)
    echo "   📊 Found $article_count articles"
else
    echo "   ❌ GET /articles failed"
    echo "   Response: $response"
fi

# Test 3: Get latest article
echo ""
echo "3. Testing GET /articles/latest..."
response=$(curl -s "$API_URL/articles/latest")
if echo "$response" | grep -q "success"; then
    echo "   ✅ GET /articles/latest works"
    title=$(echo "$response" | grep -o '"title":"[^"]*"' | head -1 | cut -d'"' -f4)
    echo "   📄 Latest article: $title"
else
    echo "   ❌ GET /articles/latest failed"
fi

# Test 4: Get articles with versions
echo ""
echo "4. Testing GET /articles/with-versions..."
response=$(curl -s "$API_URL/articles/with-versions")
if echo "$response" | grep -q "success"; then
    echo "   ✅ GET /articles/with-versions works"
    version_count=$(echo "$response" | grep -o '"updated_versions"' | wc -l)
    echo "   📊 Articles with versions endpoint working"
else
    echo "   ❌ GET /articles/with-versions failed"
fi

# Test 5: Get single article
echo ""
echo "5. Testing GET /articles/1..."
response=$(curl -s "$API_URL/articles/1")
if echo "$response" | grep -q "success"; then
    echo "   ✅ GET /articles/{id} works"
else
    echo "   ⚠️  GET /articles/{id} - Article may not exist"
fi

echo ""
echo "================================"
echo "✅ Phase 1 tests complete!"
echo ""
echo "Next steps:"
echo "1. If all tests passed, proceed to Phase 2"
echo "2. If API is not running, start it with: cd laravel-api && php artisan serve"

