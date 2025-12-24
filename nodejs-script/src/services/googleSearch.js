/**
 * Google Search Service
 * Searches Google for articles related to a given title
 */

import axios from 'axios';
import * as cheerio from 'cheerio';

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
const GOOGLE_CSE_ID = process.env.GOOGLE_CSE_ID;

/**
 * Search Google for related articles
 * @param {string} query - The search query (article title)
 * @returns {Promise<string[]>} - Array of URLs
 */
export async function searchGoogle(query) {
    // If Google API credentials are available, use the official API
    if (GOOGLE_API_KEY && GOOGLE_CSE_ID) {
        return searchGoogleAPI(query);
    }
    
    // Otherwise, use web scraping (less reliable)
    return searchGoogleScrape(query);
}

/**
 * Search using Google Custom Search API
 * @param {string} query - The search query
 * @returns {Promise<string[]>} - Array of URLs
 */
async function searchGoogleAPI(query) {
    try {
        const response = await axios.get('https://www.googleapis.com/customsearch/v1', {
            params: {
                key: GOOGLE_API_KEY,
                cx: GOOGLE_CSE_ID,
                q: query,
                num: 10 // Get 10 results to filter
            }
        });

        if (response.data.items) {
            return response.data.items
                .map(item => item.link)
                .filter(url => isArticleUrl(url));
        }

        return [];
    } catch (error) {
        console.error('Google API Error:', error.message);
        // Fallback to scraping
        return searchGoogleScrape(query);
    }
}

/**
 * Search by scraping Google (fallback method)
 * Note: This may not work reliably due to Google's anti-scraping measures
 * @param {string} query - The search query
 * @returns {Promise<string[]>} - Array of URLs
 */
async function searchGoogleScrape(query) {
    try {
        console.log('   Using DuckDuckGo as fallback search...');
        
        // Use DuckDuckGo HTML version as it's more scraping-friendly
        const searchUrl = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query + ' blog article')}`;
        
        const response = await axios.get(searchUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });

        const $ = cheerio.load(response.data);
        const links = [];

        // DuckDuckGo HTML results
        $('.result__url').each((i, elem) => {
            const href = $(elem).attr('href');
            if (href && isArticleUrl(href)) {
                links.push(href);
            }
        });

        // Also try extracting from result links
        $('.result__a').each((i, elem) => {
            const href = $(elem).attr('href');
            if (href && isArticleUrl(href)) {
                // DuckDuckGo wraps URLs, extract the actual URL
                const actualUrl = extractActualUrl(href);
                if (actualUrl && !links.includes(actualUrl)) {
                    links.push(actualUrl);
                }
            }
        });

        return links.slice(0, 5); // Return top 5 results
    } catch (error) {
        console.error('Search scraping error:', error.message);
        return [];
    }
}

/**
 * Extract actual URL from DuckDuckGo redirect URL
 * @param {string} redirectUrl - The redirect URL
 * @returns {string|null} - The actual URL
 */
function extractActualUrl(redirectUrl) {
    try {
        if (redirectUrl.includes('uddg=')) {
            const urlParam = new URL(redirectUrl, 'https://duckduckgo.com').searchParams.get('uddg');
            return urlParam ? decodeURIComponent(urlParam) : null;
        }
        return redirectUrl.startsWith('http') ? redirectUrl : null;
    } catch {
        return null;
    }
}

/**
 * Check if a URL is likely an article/blog page
 * @param {string} url - The URL to check
 * @returns {boolean}
 */
function isArticleUrl(url) {
    if (!url || typeof url !== 'string') return false;
    
    // Exclude common non-article patterns
    const excludePatterns = [
        /beyondchats\.com/i,
        /youtube\.com/i,
        /facebook\.com/i,
        /twitter\.com/i,
        /linkedin\.com/i,
        /instagram\.com/i,
        /pinterest\.com/i,
        /reddit\.com/i,
        /quora\.com/i,
        /wikipedia\.org/i,
        /amazon\.com/i,
        /\.pdf$/i,
        /\.doc$/i,
        /\/tag\//i,
        /\/category\//i,
        /\/author\//i,
        /\/page\/\d+/i
    ];

    if (excludePatterns.some(pattern => pattern.test(url))) {
        return false;
    }

    // Include patterns that suggest article content
    const includePatterns = [
        /blog/i,
        /article/i,
        /post/i,
        /news/i,
        /guide/i,
        /\/\d{4}\/\d{2}\//i, // Date-based URLs
        /-[a-z]+-[a-z]+/i   // Slug-like patterns
    ];

    return includePatterns.some(pattern => pattern.test(url));
}


