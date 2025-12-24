# 🧪 Testing Guide - BeyondChats Assignment

Complete step-by-step guide to run and test all three phases of the project.

---

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] **PHP 8.1+** installed (`php -v`)
- [ ] **Composer** installed (`composer --version`)
- [ ] **MySQL 8.0+** installed and running
- [ ] **Node.js 18+** installed (`node -v`)
- [ ] **npm** or **yarn** installed (`npm -v`)
- [ ] **Git** installed (optional, for cloning)

---

## 🚀 Phase 1: Laravel API Setup & Testing

### Step 1: Install Dependencies

```bash
# Navigate to Laravel project
cd laravel-api

# Install PHP dependencies
composer install
```

### Step 2: Configure Environment

```bash
# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate
```

### Step 3: Configure Database

Edit `.env` file and set your database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=beyondchats_articles
DB_USERNAME=root
DB_PASSWORD=your_password_here
```

### Step 4: Create Database

```bash
# Option 1: Using MySQL command line
mysql -u root -p -e "CREATE DATABASE beyondchats_articles;"

# Option 2: Using phpMyAdmin or MySQL Workbench
# Create database named: beyondchats_articles
```

### Step 5: Run Migrations

```bash
php artisan migrate
```

### Step 6: Seed Database (Load 5 Articles)

```bash
php artisan db:seed
```

**Expected Output:**
```
Seeded 5 oldest articles from BeyondChats blog!
```

### Step 7: Start Laravel Server

```bash
php artisan serve
```

**Server will start at:** `http://localhost:8000`

### Step 8: Test Laravel API

#### Test 1: Check API Health

```bash
curl http://localhost:8000/
```

**Expected Response:**
```json
{
  "name": "BeyondChats Article API",
  "version": "1.0.0",
  "description": "API for managing BeyondChats blog articles"
}
```

#### Test 2: Get All Articles

```bash
curl http://localhost:8000/api/articles
```

**Expected:** JSON response with paginated articles

#### Test 3: Get Latest Article

```bash
curl http://localhost:8000/api/articles/latest
```

**Expected:** JSON with the latest original article

#### Test 4: Get Articles with Versions

```bash
curl http://localhost:8000/api/articles/with-versions
```

**Expected:** JSON with articles and their enhanced versions

#### Test 5: Get Single Article

```bash
curl http://localhost:8000/api/articles/1
```

**Expected:** JSON with article details

#### Test 6: Create New Article (POST)

```bash
curl -X POST http://localhost:8000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Article",
    "content": "<p>This is a test article content.</p>",
    "excerpt": "Test excerpt",
    "author": "Test Author",
    "tags": ["test", "demo"]
  }'
```

**Expected:** JSON with created article (status 201)

#### Test 7: Update Article (PUT)

```bash
curl -X PUT http://localhost:8000/api/articles/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Test Article"
  }'
```

**Expected:** JSON with updated article

#### Test 8: Delete Article (DELETE)

```bash
curl -X DELETE http://localhost:8000/api/articles/1
```

**Expected:** Success message

### Alternative: Test with Browser

1. Open browser: `http://localhost:8000/api/articles`
2. You should see JSON response with articles

### Alternative: Test with Postman

1. Import the API endpoints
2. Create a new request collection
3. Test each endpoint

---

## 🔍 Phase 2: NodeJS Script Setup & Testing

### Step 1: Install Dependencies

```bash
# Navigate to NodeJS project
cd nodejs-script

# Install npm packages
npm install
```

### Step 2: Configure Environment

```bash
# Copy environment file
cp .env.example .env
```

### Step 3: Edit .env File

```env
# Laravel API URL (must be running)
LARAVEL_API_URL=http://localhost:8000/api

# OpenAI API Key (required for LLM enhancement)
# Get from: https://platform.openai.com/api-keys
OPENAI_API_KEY=sk-your-openai-api-key-here

# Google Custom Search (Optional - fallback to DuckDuckGo if not provided)
GOOGLE_API_KEY=your_google_api_key
GOOGLE_CSE_ID=your_custom_search_engine_id
```

### Step 4: Test NodeJS Script

#### Test 1: Run Script (Without OpenAI - Basic Enhancement)

```bash
# Comment out OPENAI_API_KEY in .env temporarily
npm start
```

**Expected Output:**
```
🚀 Starting BeyondChats Article Enhancer...

📥 Step 1: Fetching latest article from Laravel API...
✅ Found article: "Chatbots Magic: Beginner's Guidebook"

🔍 Step 2: Searching Google for related articles...
   Using DuckDuckGo as fallback search...
✅ Found 2 competitor articles to analyze

📄 Step 3: Scraping competitor articles...
   Scraping: https://example.com/article1
   Scraping: https://example.com/article2
✅ Successfully scraped 2 articles

🤖 Step 4: Enhancing article using LLM...
   ⚠️ No OpenAI API key found. Using basic enhancement...
✅ Article enhanced successfully

📤 Step 5: Publishing enhanced article...
✅ Enhanced article published with ID: 6

🎉 Article enhancement complete!
```

#### Test 2: Run Script (With OpenAI - Full Enhancement)

```bash
# Add your OpenAI API key to .env
# Then run:
npm start
```

**Expected:** Full LLM-powered enhancement

### Step 3: Verify Enhanced Article in Database

```bash
# Check Laravel API
curl http://localhost:8000/api/articles/with-versions
```

You should see the original article with an `updated_versions` array containing the enhanced version.

---

## ⚛️ Phase 3: React Frontend Setup & Testing

### Step 1: Install Dependencies

```bash
# Navigate to React project
cd react-frontend

# Install npm packages
npm install
```

### Step 2: Configure Environment

```bash
# Copy environment file
cp .env.example .env
```

The `.env` file should already have:
```env
VITE_API_URL=http://localhost:8000/api
```

### Step 3: Start Development Server

```bash
npm run dev
```

**Server will start at:** `http://localhost:5173`

### Step 4: Test React Frontend

#### Test 1: Open in Browser

1. Open: `http://localhost:5173`
2. You should see:
   - Header with "BeyondChats" logo
   - Page title: "BeyondChats Articles"
   - Grid of article cards (5 articles)

#### Test 2: View Article Details

1. Click on any article card
2. You should see:
   - Full article content
   - Article metadata (author, date)
   - Tags
   - Version toggle (if enhanced version exists)

#### Test 3: Test Version Toggle

1. If an article has an enhanced version:
   - Click "Enhanced ✨" button
   - Should navigate to enhanced version
   - Click "Original 📝" to go back

#### Test 4: Test Responsive Design

1. Resize browser window
2. Articles should reflow to single column on mobile
3. Navigation should adapt

---

## 🔄 End-to-End Testing Flow

### Complete Workflow Test

#### Step 1: Start Laravel API

```bash
cd laravel-api
php artisan serve
# Keep this terminal open
```

#### Step 2: Verify Articles Exist

```bash
# In new terminal
curl http://localhost:8000/api/articles/latest
```

#### Step 3: Run NodeJS Enhancement Script

```bash
# In new terminal
cd nodejs-script
npm start
```

**Wait for completion** - This will:
- Fetch latest article
- Search Google
- Scrape competitor articles
- Enhance with LLM
- Publish enhanced version

#### Step 4: Verify Enhanced Article

```bash
curl http://localhost:8000/api/articles/with-versions
```

You should see articles with `updated_versions` array.

#### Step 5: Start React Frontend

```bash
# In new terminal
cd react-frontend
npm run dev
```

#### Step 6: View in Browser

1. Open: `http://localhost:5173`
2. You should see:
   - Original articles
   - Enhanced versions (if created)
   - Version toggle buttons

#### Step 7: Test Full Flow

1. Click on an original article
2. Click "Enhanced ✨" to view enhanced version
3. Compare content differences
4. Navigate back to home

---

## 🐛 Troubleshooting

### Laravel Issues

**Problem:** `composer install` fails
```bash
# Solution: Update Composer
composer self-update
```

**Problem:** Database connection error
```bash
# Solution: Check MySQL is running
sudo service mysql start  # Linux
brew services start mysql  # macOS
```

**Problem:** Migration fails
```bash
# Solution: Drop and recreate database
php artisan migrate:fresh
php artisan db:seed
```

### NodeJS Issues

**Problem:** `npm install` fails
```bash
# Solution: Clear cache and retry
npm cache clean --force
npm install
```

**Problem:** Laravel API not reachable
```bash
# Solution: Check Laravel is running
curl http://localhost:8000/api/articles/latest
```

**Problem:** OpenAI API error
```bash
# Solution: Check API key is valid
# Test with: curl https://api.openai.com/v1/models \
#   -H "Authorization: Bearer YOUR_API_KEY"
```

### React Issues

**Problem:** API calls fail (CORS)
```bash
# Solution: Check Laravel CORS config
# File: laravel-api/config/cors.php
# Should have: 'allowed_origins' => ['*']
```

**Problem:** Blank page
```bash
# Solution: Check browser console for errors
# Check API URL in .env matches Laravel server
```

**Problem:** Articles not loading
```bash
# Solution: Verify Laravel API is running
curl http://localhost:8000/api/articles/with-versions
```

---

## 📊 Expected Test Results

### Database State After Seeding

- **5 original articles** in `articles` table
- All with `is_original = true`
- All with `parent_id = null`

### After Running NodeJS Script

- **1 enhanced article** created
- Enhanced article has `is_original = false`
- Enhanced article has `parent_id` pointing to original
- Original article has `updated_versions` relationship

### Frontend Display

- **5 article cards** on home page
- Each card shows:
  - Title
  - Excerpt
  - Author
  - Date
  - Badge (Original/Enhanced)
  - Tags
- Version toggle appears if enhanced version exists

---

## ✅ Quick Test Checklist

- [ ] Laravel API responds at `http://localhost:8000`
- [ ] API returns articles at `/api/articles`
- [ ] Database has 5 articles after seeding
- [ ] NodeJS script runs without errors
- [ ] Enhanced article is created in database
- [ ] React frontend loads at `http://localhost:5173`
- [ ] Articles display on frontend
- [ ] Article detail page works
- [ ] Version toggle works (if enhanced exists)
- [ ] Responsive design works on mobile

---

## 🎯 Testing Commands Summary

```bash
# Terminal 1: Laravel API
cd laravel-api
php artisan serve

# Terminal 2: NodeJS Script
cd nodejs-script
npm start

# Terminal 3: React Frontend
cd react-frontend
npm run dev

# Terminal 4: Testing
curl http://localhost:8000/api/articles
curl http://localhost:8000/api/articles/latest
curl http://localhost:8000/api/articles/with-versions
```

---

## 📝 Notes

1. **Keep Laravel running** while testing NodeJS and React
2. **OpenAI API key** is optional but recommended for full functionality
3. **Google API** is optional - script falls back to DuckDuckGo
4. **Database** must be created before running migrations
5. **CORS** is configured to allow all origins for development

---

## 🆘 Need Help?

If you encounter issues:

1. Check all services are running
2. Verify environment variables are set
3. Check terminal error messages
4. Review browser console for frontend errors
5. Check Laravel logs: `laravel-api/storage/logs/laravel.log`

---

**Happy Testing! 🚀**

