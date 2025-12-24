#!/bin/bash

# Project Validation Script
# Validates that all required files and structure are in place

set -e

echo "🔍 BeyondChats Project Validation"
echo "=================================="
echo ""

GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

ERRORS=0
WARNINGS=0

# Function to check file exists
check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✅${NC} $1"
        return 0
    else
        echo -e "${RED}❌${NC} $1 (MISSING)"
        ((ERRORS++))
        return 1
    fi
}

# Function to check directory exists
check_dir() {
    if [ -d "$1" ]; then
        echo -e "${GREEN}✅${NC} $1/"
        return 0
    else
        echo -e "${RED}❌${NC} $1/ (MISSING)"
        ((ERRORS++))
        return 1
    fi
}

# Check root files
echo "📄 Root Files:"
check_file "README.md"
check_file "TESTING_GUIDE.md"
check_file "quick-start.sh"
echo ""

# Check Laravel API structure
echo "🔧 Laravel API Structure:"
check_dir "laravel-api"
check_file "laravel-api/composer.json"
check_file "laravel-api/.env.example"
check_dir "laravel-api/app"
check_file "laravel-api/app/Models/Article.php"
check_file "laravel-api/app/Http/Controllers/ArticleController.php"
check_file "laravel-api/app/Console/Commands/ScrapeArticles.php"
check_dir "laravel-api/database/migrations"
check_file "laravel-api/database/migrations/2024_01_01_000001_create_articles_table.php"
check_dir "laravel-api/database/seeders"
check_file "laravel-api/database/seeders/ArticleSeeder.php"
check_file "laravel-api/routes/api.php"
check_file "laravel-api/routes/web.php"
echo ""

# Check NodeJS Script structure
echo "📦 NodeJS Script Structure:"
check_dir "nodejs-script"
check_file "nodejs-script/package.json"
check_file "nodejs-script/.env.example"
check_dir "nodejs-script/src"
check_file "nodejs-script/src/index.js"
check_dir "nodejs-script/src/services"
check_file "nodejs-script/src/services/articleService.js"
check_file "nodejs-script/src/services/googleSearch.js"
check_file "nodejs-script/src/services/scraper.js"
check_file "nodejs-script/src/services/llmService.js"
echo ""

# Check React Frontend structure
echo "⚛️  React Frontend Structure:"
check_dir "react-frontend"
check_file "react-frontend/package.json"
check_file "react-frontend/.env.example"
check_file "react-frontend/vite.config.js"
check_file "react-frontend/index.html"
check_dir "react-frontend/src"
check_file "react-frontend/src/App.jsx"
check_file "react-frontend/src/main.jsx"
check_dir "react-frontend/src/components"
check_file "react-frontend/src/components/Header.jsx"
check_file "react-frontend/src/components/ArticleCard.jsx"
check_dir "react-frontend/src/pages"
check_file "react-frontend/src/pages/Home.jsx"
check_file "react-frontend/src/pages/ArticleDetail.jsx"
check_dir "react-frontend/src/services"
check_file "react-frontend/src/services/api.js"
check_dir "react-frontend/src/styles"
check_file "react-frontend/src/styles/index.css"
echo ""

# Validate JSON files
echo "📋 Validating JSON Files:"
if command -v python3 &> /dev/null; then
    python3 -m json.tool laravel-api/composer.json > /dev/null 2>&1 && echo -e "${GREEN}✅${NC} laravel-api/composer.json (valid JSON)" || echo -e "${RED}❌${NC} laravel-api/composer.json (invalid JSON)"
    python3 -m json.tool nodejs-script/package.json > /dev/null 2>&1 && echo -e "${GREEN}✅${NC} nodejs-script/package.json (valid JSON)" || echo -e "${RED}❌${NC} nodejs-script/package.json (invalid JSON)"
    python3 -m json.tool react-frontend/package.json > /dev/null 2>&1 && echo -e "${GREEN}✅${NC} react-frontend/package.json (valid JSON)" || echo -e "${RED}❌${NC} react-frontend/package.json (invalid JSON)"
else
    echo -e "${YELLOW}⚠️${NC}  Python3 not found, skipping JSON validation"
    ((WARNINGS++))
fi
echo ""

# Check for critical code patterns
echo "🔍 Checking Code Patterns:"
if grep -q "Chanda Vamshi Vardhan" README.md 2>/dev/null; then
    echo -e "${GREEN}✅${NC} Author name updated in README.md"
else
    echo -e "${RED}❌${NC} Author name not found in README.md"
    ((ERRORS++))
fi

if grep -q "class Article" laravel-api/app/Models/Article.php 2>/dev/null; then
    echo -e "${GREEN}✅${NC} Article model class found"
else
    echo -e "${RED}❌${NC} Article model class not found"
    ((ERRORS++))
fi

if grep -q "ArticleController" laravel-api/app/Http/Controllers/ArticleController.php 2>/dev/null; then
    echo -e "${GREEN}✅${NC} ArticleController class found"
else
    echo -e "${RED}❌${NC} ArticleController class not found"
    ((ERRORS++))
fi

if grep -q "fetchArticlesWithVersions" react-frontend/src/services/api.js 2>/dev/null; then
    echo -e "${GREEN}✅${NC} API service functions found"
else
    echo -e "${RED}❌${NC} API service functions not found"
    ((ERRORS++))
fi
echo ""

# Summary
echo "=================================="
echo "📊 Validation Summary:"
echo "=================================="

if [ $ERRORS -eq 0 ]; then
    echo -e "${GREEN}✅ All critical files and structure validated!${NC}"
    echo ""
    echo "Next steps to run the project:"
    echo "1. Install PHP 8.1+, Composer, MySQL, Node.js 18+"
    echo "2. Follow instructions in TESTING_GUIDE.md"
    echo "3. Or run: ./quick-start.sh"
    exit 0
else
    echo -e "${RED}❌ Found $ERRORS error(s)${NC}"
    if [ $WARNINGS -gt 0 ]; then
        echo -e "${YELLOW}⚠️  Found $WARNINGS warning(s)${NC}"
    fi
    exit 1
fi

