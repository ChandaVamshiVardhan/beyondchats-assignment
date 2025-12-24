/**
 * Temporary Node.js API Server
 * Mimics Laravel API endpoints until PHP is installed
 */

const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 8000;

app.use(cors());
app.use(express.json());

// Sample articles data (matching the seeder)
const articles = [
    {
        id: 1,
        title: "Chatbots Magic: Beginner's Guidebook",
        slug: "chatbots-magic-beginners-guidebook",
        excerpt: "Embrace the evolution by understanding your website's unique needs and leveraging Chatbots to create meaningful user experiences.",
        content: "<h2>What is an AI Chatbot?</h2><p>Imagine having a personal assistant available 24/7, ready to respond to your queries, guide you through tasks, and engage in meaningful conversations.</p>",
        author: "Ritika Sankhla",
        published_at: "2023-12-05T00:00:00.000000Z",
        source_url: "https://beyondchats.com/blogs/introduction-to-chatbots/",
        featured_image: "https://beyondchats.com/wp-content/uploads/2023/12/Introduction-to-Chatbots.png",
        tags: ["ai chatbot", "AI Chatbots", "Artificial Intelligence"],
        is_original: true,
        parent_id: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        id: 2,
        title: "7 ways a Live Chatbot transforms customer interaction",
        slug: "7-ways-live-chatbot-transforms-customer-interaction",
        excerpt: "Integrating live chatbots transforms customer interactions, enhancing satisfaction and streamlining support services for businesses.",
        content: "<h2>What is a Live Chatbot?</h2><p>A live chatbot is an artificial intelligence-powered conversational agent designed to engage with users in real-time through a chat interface.</p>",
        author: "Ritika Sankhla",
        published_at: "2023-12-06T00:00:00.000000Z",
        source_url: "https://beyondchats.com/blogs/live-chatbot/",
        featured_image: "https://beyondchats.com/wp-content/uploads/2023/12/Live-Chatbot.png",
        tags: ["AI Chatbots", "Artificial Intelligence", "Digital Assistants"],
        is_original: true,
        parent_id: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        id: 3,
        title: "7 Clear Indicators Your Business Needs a Virtual Assistant",
        slug: "7-clear-indicators-business-needs-virtual-assistant",
        excerpt: "Virtual Assistants can turn tough situations into big wins, helping tired staff handle heavy workloads.",
        content: "<h2>The Need for Virtual Assistance</h2><p>Does your business have ambitious goals for the year, aiming to boost revenue and secure success?</p>",
        author: "Ritika Sankhla",
        published_at: "2023-12-07T00:00:00.000000Z",
        source_url: "https://beyondchats.com/blogs/virtual-assistant/",
        featured_image: "https://beyondchats.com/wp-content/uploads/2023/12/Virtual-Assistant.png",
        tags: ["AI Chatbots", "Virtual assistants"],
        is_original: true,
        parent_id: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        id: 4,
        title: "10X Your Leads: How Chatbots Revolutionize Lead Generation",
        slug: "10x-your-leads-chatbots-revolutionize-lead-generation",
        excerpt: "Explore lead generation chatbots: discover their benefits, effective strategies, best practices, and the path to e-commerce success.",
        content: "<h2>Benefits of Lead Generation Chatbots</h2><p>In the fast-paced digital landscape, where the success of businesses relies heavily on effective online presence and customer engagement.</p>",
        author: "Ritika Sankhla",
        published_at: "2023-12-08T00:00:00.000000Z",
        source_url: "https://beyondchats.com/blogs/lead-generation-chatbots/",
        featured_image: "https://beyondchats.com/wp-content/uploads/2023/12/Lead-Generation-Chatbots.png",
        tags: ["AI Chatbots", "Lead generation"],
        is_original: true,
        parent_id: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        id: 5,
        title: "Can Chatbots Boost Small Business Growth?",
        slug: "can-chatbots-boost-small-business-growth",
        excerpt: "Seize the opportunity, embrace the chatbot revolution, and let your small business flourish with growth, efficiency, and success.",
        content: "<h2>Small Business Challenges</h2><p>Hey there, small business hero! Feeling the weight of handling everything solo?</p>",
        author: "Ritika Sankhla",
        published_at: "2023-12-08T00:00:00.000000Z",
        source_url: "https://beyondchats.com/blogs/chatbots-for-small-business-growth/",
        featured_image: "https://beyondchats.com/wp-content/uploads/2023/12/Chatbots-for-Small-Business.png",
        tags: ["ai chatbot", "AI Chatbots"],
        is_original: true,
        parent_id: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    }
];

// GET /api/articles/with-versions
app.get('/api/articles/with-versions', (req, res) => {
    const articlesWithVersions = articles.map(article => ({
        ...article,
        updated_versions: [],
        parent: null
    }));
    
    res.json({
        success: true,
        data: articlesWithVersions,
        message: 'Articles with versions retrieved successfully'
    });
});

// GET /api/articles/latest
app.get('/api/articles/latest', (req, res) => {
    const latest = articles.filter(a => a.is_original).sort((a, b) => 
        new Date(b.published_at) - new Date(a.published_at)
    )[0];
    
    res.json({
        success: true,
        data: latest,
        message: 'Latest article retrieved successfully'
    });
});

// GET /api/articles
app.get('/api/articles', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.per_page) || 10;
    const start = (page - 1) * perPage;
    const end = start + perPage;
    
    res.json({
        success: true,
        data: {
            data: articles.slice(start, end),
            current_page: page,
            per_page: perPage,
            total: articles.length,
            last_page: Math.ceil(articles.length / perPage)
        },
        message: 'Articles retrieved successfully'
    });
});

// GET /api/articles/:id
app.get('/api/articles/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const article = articles.find(a => a.id === id);
    
    if (!article) {
        return res.status(404).json({
            success: false,
            message: 'Article not found'
        });
    }
    
    res.json({
        success: true,
        data: {
            ...article,
            updated_versions: [],
            parent: null
        },
        message: 'Article retrieved successfully'
    });
});

// POST /api/articles
app.post('/api/articles', (req, res) => {
    const newArticle = {
        id: articles.length + 1,
        ...req.body,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    };
    articles.push(newArticle);
    
    res.status(201).json({
        success: true,
        data: newArticle,
        message: 'Article created successfully'
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        name: 'BeyondChats Article API',
        version: '1.0.0',
        description: 'API for managing BeyondChats blog articles',
        endpoints: {
            articles: '/api/articles',
            latest: '/api/articles/latest',
            with_versions: '/api/articles/with-versions'
        }
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Temporary API Server running on http://localhost:${PORT}`);
    console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
    console.log(`✅ React frontend can now connect to this server`);
});

