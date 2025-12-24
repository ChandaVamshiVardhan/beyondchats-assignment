/**
 * BeyondChats Article Enhancer
 * 
 * This script:
 * 1. Fetches the latest article from Laravel API
 * 2. Searches the article's title on Google
 * 3. Scrapes the first 2 blog articles from search results
 * 4. Uses LLM to enhance the original article based on competitor content
 * 5. Publishes the enhanced version back to the API
 */

import dotenv from 'dotenv';
import { fetchLatestArticle, publishEnhancedArticle } from './services/articleService.js';
import { searchGoogle } from './services/googleSearch.js';
import { scrapeArticle } from './services/scraper.js';
import { enhanceArticle } from './services/llmService.js';

dotenv.config();

const LARAVEL_API_URL = process.env.LARAVEL_API_URL || 'http://localhost:8000/api';

async function main() {
    console.log('🚀 Starting BeyondChats Article Enhancer...\n');

    try {
        // Step 1: Fetch latest article from Laravel API
        console.log('📥 Step 1: Fetching latest article from Laravel API...');
        const originalArticle = await fetchLatestArticle(LARAVEL_API_URL);
        
        if (!originalArticle) {
            console.error('❌ No articles found in the database.');
            process.exit(1);
        }
        
        console.log(`✅ Found article: "${originalArticle.title}"\n`);

        // Step 2: Search Google for the article title
        console.log('🔍 Step 2: Searching Google for related articles...');
        const searchResults = await searchGoogle(originalArticle.title);
        
        // Filter to get only blog/article links (excluding beyondchats.com)
        const blogLinks = searchResults
            .filter(link => !link.includes('beyondchats.com'))
            .slice(0, 2);
        
        console.log(`✅ Found ${blogLinks.length} competitor articles to analyze\n`);

        if (blogLinks.length === 0) {
            console.warn('⚠️ No competitor articles found. Skipping enhancement.');
            process.exit(0);
        }

        // Step 3: Scrape content from the competitor articles
        console.log('📄 Step 3: Scraping competitor articles...');
        const competitorArticles = [];
        
        for (const link of blogLinks) {
            console.log(`   Scraping: ${link}`);
            const scrapedContent = await scrapeArticle(link);
            if (scrapedContent) {
                competitorArticles.push({
                    url: link,
                    ...scrapedContent
                });
            }
        }
        
        console.log(`✅ Successfully scraped ${competitorArticles.length} articles\n`);

        // Step 4: Use LLM to enhance the original article
        console.log('🤖 Step 4: Enhancing article using LLM...');
        const enhancedContent = await enhanceArticle(originalArticle, competitorArticles);
        console.log('✅ Article enhanced successfully\n');

        // Step 5: Publish the enhanced article
        console.log('📤 Step 5: Publishing enhanced article...');
        const publishedArticle = await publishEnhancedArticle(LARAVEL_API_URL, {
            title: `${originalArticle.title} (Enhanced)`,
            content: enhancedContent.content,
            excerpt: enhancedContent.excerpt,
            author: originalArticle.author,
            tags: originalArticle.tags,
            is_original: false,
            parent_id: originalArticle.id,
            references: competitorArticles.map(a => ({
                title: a.title,
                url: a.url
            }))
        });
        
        console.log(`✅ Enhanced article published with ID: ${publishedArticle.id}\n`);
        
        console.log('🎉 Article enhancement complete!');
        console.log('─'.repeat(50));
        console.log(`Original: ${originalArticle.title}`);
        console.log(`Enhanced: ${publishedArticle.title}`);
        console.log(`References: ${competitorArticles.length} articles cited`);

    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

main();


