# BeyondChats Technical Assignment

A full-stack application for scraping, storing, and displaying blog articles from BeyondChats. This project demonstrates proficiency in **Laravel**, **NodeJS**, and **ReactJS** as required for the Technical Product Manager role.

---

## 📋 Table of Contents

- [Quick Start](#-quick-start)
- [Project Overview](#project-overview)
- [Architecture Diagram](#architecture-diagram)
- [Data Flow](#data-flow)
- [Project Structure](#project-structure)
- [Phase 1: Laravel API](#phase-1-laravel-api)
- [Phase 2: NodeJS Script](#phase-2-nodejs-script)
- [Phase 3: React Frontend](#phase-3-react-frontend)
- [API Documentation](#api-documentation)
- [Local Setup Instructions](#local-setup-instructions)
- [Testing Guide](#testing-guide)
- [Live Demo](#live-demo)

---

## ⚡ Quick Start

### Prerequisites
- PHP 8.1+, Composer, MySQL 8.0+, Node.js 18+

### 1. Laravel API (Terminal 1)
```bash
cd laravel-api
composer install
cp .env.example .env
php artisan key:generate
# Edit .env with your database credentials
php artisan migrate
php artisan db:seed
php artisan serve
# ✅ API running at http://localhost:8000
```

### 2. NodeJS Script (Terminal 2 - Optional)
```bash
cd nodejs-script
npm install
cp .env.example .env
# Edit .env with OPENAI_API_KEY (optional)
npm start
# ✅ Enhances latest article and publishes to API
```

### 3. React Frontend (Terminal 3)
```bash
cd react-frontend
npm install
npm run dev
# ✅ Frontend running at http://localhost:5173
```

### Quick Test
```bash
# Test API
curl http://localhost:8000/api/articles

# Open browser
open http://localhost:5173
```

**📖 For detailed testing instructions, see [TESTING_GUIDE.md](./TESTING_GUIDE.md)**

---

## 🎯 Project Overview

This assignment consists of three phases:

| Phase | Technology | Description | Difficulty |
|-------|------------|-------------|------------|
| 1 | Laravel | Scrape 5 oldest articles + CRUD APIs | Moderate |
| 2 | NodeJS | AI-powered article enhancement | Very Difficult |
| 3 | ReactJS | Responsive frontend to display articles | Easy |

---

## 🏗️ Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           BeyondChats Article System                        │
└─────────────────────────────────────────────────────────────────────────────┘

    ┌──────────────────┐         ┌──────────────────┐         ┌──────────────────┐
    │                  │         │                  │         │                  │
    │   BeyondChats    │◄────────│   Laravel API    │◄────────│   NodeJS Script  │
    │   Blog Website   │ Scrape  │   (Phase 1)      │  Fetch  │   (Phase 2)      │
    │                  │         │                  │  Latest │                  │
    └──────────────────┘         └────────┬─────────┘         └────────┬─────────┘
                                          │                            │
                                          │                            │
                                          ▼                            ▼
                                 ┌──────────────────┐         ┌──────────────────┐
                                 │                  │         │                  │
                                 │     MySQL        │         │   Google Search  │
                                 │    Database      │         │   + LLM API      │
                                 │                  │         │   (OpenAI)       │
                                 └────────┬─────────┘         └──────────────────┘
                                          │
                                          │
                                          ▼
                                 ┌──────────────────┐
                                 │                  │
                                 │   React Frontend │
                                 │   (Phase 3)      │
                                 │                  │
                                 └──────────────────┘
```

---

## 🔄 Data Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              DATA FLOW DIAGRAM                              │
└─────────────────────────────────────────────────────────────────────────────┘

Phase 1 Flow:
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ BeyondChats │───▶│   Scraper   │───▶│   Laravel   │───▶│   MySQL     │
│    Blog     │    │  (Artisan)  │    │     API     │    │     DB      │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
                   php artisan         Store articles    articles table
                   scrape:articles


Phase 2 Flow:
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Laravel   │───▶│   NodeJS    │───▶│   Google    │───▶│     LLM     │
│     API     │    │   Script    │    │   Search    │    │   (OpenAI)  │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
 GET /latest           │                   │                   │
                       ▼                   ▼                   ▼
              ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
              │   Scrape    │───▶│   Enhance   │───▶│   Publish   │
              │  2 Articles │    │   Content   │    │  via API    │
              └─────────────┘    └─────────────┘    └─────────────┘


Phase 3 Flow:
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Laravel   │───▶│   React     │───▶│    User     │
│     API     │    │  Frontend   │    │  Interface  │
└─────────────┘    └─────────────┘    └─────────────┘
 GET /articles      Display both      Original +
 with-versions      versions          Enhanced
```

---

## 📁 Project Structure

```
p1_112/
├── README.md                    # This file
├── Technical Product Manager - Assignment.pdf
│
├── laravel-api/                 # Phase 1: Laravel Backend
│   ├── app/
│   │   ├── Console/Commands/
│   │   │   └── ScrapeArticles.php      # Artisan command to scrape
│   │   ├── Http/Controllers/
│   │   │   └── ArticleController.php   # CRUD API controller
│   │   └── Models/
│   │       └── Article.php             # Eloquent model
│   ├── database/
│   │   ├── migrations/
│   │   │   └── create_articles_table.php
│   │   └── seeders/
│   │       └── ArticleSeeder.php       # Pre-loaded 5 articles
│   ├── routes/
│   │   └── api.php                     # API routes
│   └── composer.json
│
├── nodejs-script/               # Phase 2: NodeJS Enhancement
│   ├── src/
│   │   ├── index.js                    # Main script
│   │   ├── services/
│   │   │   ├── articleService.js       # Fetch from Laravel API
│   │   │   ├── googleSearch.js         # Search Google
│   │   │   ├── scraper.js              # Scrape competitor articles
│   │   │   └── llmService.js           # OpenAI enhancement
│   │   └── utils/
│   │       └── helpers.js
│   ├── package.json
│   └── .env.example
│
└── react-frontend/              # Phase 3: React UI
    ├── src/
    │   ├── components/
    │   │   ├── ArticleCard.jsx
    │   │   ├── ArticleList.jsx
    │   │   └── ArticleDetail.jsx
    │   ├── pages/
    │   │   └── Home.jsx
    │   ├── services/
    │   │   └── api.js
    │   └── App.jsx
    ├── package.json
    └── vite.config.js
```

---

## 🚀 Phase 1: Laravel API

### Features
- ✅ Scrape 5 oldest articles from [BeyondChats Blog](https://beyondchats.com/blogs/)
- ✅ Store articles in MySQL database
- ✅ Full CRUD API for articles
- ✅ Support for original + enhanced article versions
- ✅ Pagination and filtering

### Scraped Articles (5 Oldest)

| # | Title | Published Date |
|---|-------|----------------|
| 1 | Chatbots Magic: Beginner's Guidebook | Dec 5, 2023 |
| 2 | 7 ways a Live Chatbot transforms customer interaction | Dec 6, 2023 |
| 3 | 7 Clear Indicators Your Business Needs a Virtual Assistant | Dec 7, 2023 |
| 4 | 10X Your Leads: How Chatbots Revolutionize Lead Generation | Dec 8, 2023 |
| 5 | Can Chatbots Boost Small Business Growth? | Dec 8, 2023 |

### Database Schema

```sql
CREATE TABLE articles (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    excerpt TEXT,
    content LONGTEXT NOT NULL,
    author VARCHAR(100),
    published_at TIMESTAMP,
    source_url VARCHAR(255),
    featured_image VARCHAR(255),
    tags JSON,
    is_original BOOLEAN DEFAULT TRUE,
    parent_id BIGINT REFERENCES articles(id),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:8000/api
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/articles` | List all articles (paginated) |
| `GET` | `/articles/{id}` | Get single article |
| `POST` | `/articles` | Create new article |
| `PUT` | `/articles/{id}` | Update article |
| `DELETE` | `/articles/{id}` | Delete article |
| `GET` | `/articles/latest` | Get latest original article |
| `GET` | `/articles/with-versions` | Get articles with enhanced versions |

### Query Parameters for GET /articles

| Parameter | Type | Description |
|-----------|------|-------------|
| `type` | string | Filter by `original` or `updated` |
| `search` | string | Search in title |
| `per_page` | int | Items per page (default: 10) |
| `order_by` | string | Sort field (default: `published_at`) |
| `order_dir` | string | Sort direction `asc` or `desc` |

### Example Responses

**GET /api/articles/latest**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "title": "Chatbots Magic: Beginner's Guidebook",
        "slug": "chatbots-magic-beginners-guidebook",
        "excerpt": "Embrace the evolution...",
        "content": "<h2>What is an AI Chatbot?</h2>...",
        "author": "Ritika Sankhla",
        "published_at": "2023-12-05T00:00:00.000000Z",
        "source_url": "https://beyondchats.com/blogs/introduction-to-chatbots/",
        "featured_image": "https://beyondchats.com/...",
        "tags": ["AI Chatbots", "Artificial Intelligence"],
        "is_original": true,
        "parent_id": null
    },
    "message": "Latest article retrieved successfully"
}
```

**POST /api/articles** (Create Enhanced Version)
```json
{
    "title": "Chatbots Magic: Beginner's Guidebook (Enhanced)",
    "content": "<h2>Enhanced content from LLM...</h2>",
    "excerpt": "AI-enhanced version...",
    "is_original": false,
    "parent_id": 1,
    "tags": ["AI", "Chatbots"]
}
```

---

## 🧪 Testing Guide

For comprehensive testing instructions, troubleshooting, and expected results, see:

**[TESTING_GUIDE.md](./TESTING_GUIDE.md)**

This guide includes:
- Step-by-step setup for each phase
- API endpoint testing with cURL
- NodeJS script testing
- React frontend testing
- End-to-end workflow testing
- Troubleshooting common issues
- Expected test results

---

## 🛠️ Local Setup Instructions

### Prerequisites

- PHP 8.1+
- Composer
- MySQL 8.0+
- Node.js 18+
- npm or yarn

### Phase 1: Laravel API Setup

```bash
# 1. Navigate to Laravel project
cd laravel-api

# 2. Install dependencies
composer install

# 3. Copy environment file
cp .env.example .env

# 4. Generate application key
php artisan key:generate

# 5. Configure database in .env
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=beyondchats_articles
# DB_USERNAME=root
# DB_PASSWORD=your_password

# 6. Create database
mysql -u root -p -e "CREATE DATABASE beyondchats_articles;"

# 7. Run migrations
php artisan migrate

# 8. Seed with 5 scraped articles
php artisan db:seed

# 9. Start the development server
php artisan serve
# API will be available at http://localhost:8000
```

### Alternative: Scrape Articles Live

```bash
# Instead of seeding, scrape live from BeyondChats
php artisan scrape:articles --count=5
```

### Phase 2: NodeJS Script Setup

```bash
# 1. Navigate to NodeJS project
cd nodejs-script

# 2. Install dependencies
npm install

# 3. Copy environment file
cp .env.example .env

# 4. Configure environment variables
# LARAVEL_API_URL=http://localhost:8000/api
# OPENAI_API_KEY=your_openai_api_key
# GOOGLE_API_KEY=your_google_api_key (optional)
# GOOGLE_CSE_ID=your_custom_search_engine_id (optional)

# 5. Run the script
npm start
```

### Phase 3: React Frontend Setup

```bash
# 1. Navigate to React project
cd react-frontend

# 2. Install dependencies
npm install

# 3. Configure API URL in .env
# VITE_API_URL=http://localhost:8000/api

# 4. Start development server
npm run dev
# Frontend will be available at http://localhost:5173
```

---

## 🌐 Live Demo

| Component | URL |
|-----------|-----|
| Frontend | [https://your-frontend-url.vercel.app](#) |
| API | [https://your-api-url.herokuapp.com/api](#) |

> **Note:** Replace with actual deployment URLs after hosting.

---

## 🧪 Testing the API

### Using cURL

```bash
# Get all articles
curl http://localhost:8000/api/articles

# Get latest article
curl http://localhost:8000/api/articles/latest

# Get articles with versions
curl http://localhost:8000/api/articles/with-versions

# Create new article
curl -X POST http://localhost:8000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Article",
    "content": "<p>Article content here</p>",
    "author": "Test Author"
  }'

# Update article
curl -X PUT http://localhost:8000/api/articles/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title"
  }'

# Delete article
curl -X DELETE http://localhost:8000/api/articles/1
```

### Using Postman

Import the following collection:
- [Postman Collection](./postman_collection.json) *(if available)*

---

## 📝 Design Decisions

### Why Laravel?
- Robust ORM (Eloquent) for database operations
- Built-in validation and error handling
- Artisan CLI for custom commands (scraping)
- Well-structured MVC architecture

### Why Separate `is_original` and `parent_id`?
- Allows tracking of article versions
- Original articles have `is_original=true` and `parent_id=null`
- Enhanced versions have `is_original=false` and `parent_id` pointing to original
- Easy querying with Eloquent scopes

### Why Seeder Instead of Only Scraper?
- Ensures consistent data for testing
- Faster setup without network dependencies
- Live scraper available as alternative

---

## 👤 Author

**Chanda Vamshi Vardhan**  
Technical Product Manager Candidate @ BeyondChats

**GitHub:** [@ChandaVamshiVardhan](https://github.com/ChandaVamshiVardhan/)

---

## 📦 Repository Information

This is a monolithic repository containing all three phases of the assignment:
- **Laravel API** (`laravel-api/`) - Backend API and database
- **NodeJS Script** (`nodejs-script/`) - Article enhancement script
- **React Frontend** (`react-frontend/`) - User interface

**Note:** For detailed testing instructions, see [TESTING_GUIDE.md](./TESTING_GUIDE.md)


