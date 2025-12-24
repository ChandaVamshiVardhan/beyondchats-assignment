/**
 * Article Scraper Service
 * Scrapes content from competitor articles
 */

import axios from 'axios';
import * as cheerio from 'cheerio';

/**
 * Scrape an article from a given URL
 * @param {string} url - The article URL
 * @returns {Promise<Object|null>} - Scraped article data or null
 */
export async function scrapeArticle(url) {
    try {
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.5'
            },
            timeout: 10000
        });

        const $ = cheerio.load(response.data);

        // Extract title
        const title = extractTitle($);

        // Extract main content
        const content = extractContent($);

        // Extract meta description
        const description = extractDescription($);

        if (!content || content.length < 100) {
            console.log(`   ⚠️ Insufficient content from: ${url}`);
            return null;
        }

        return {
            title,
            content,
            description
        };
    } catch (error) {
        console.log(`   ⚠️ Failed to scrape ${url}: ${error.message}`);
        return null;
    }
}

/**
 * Extract the article title
 * @param {CheerioAPI} $ - Cheerio instance
 * @returns {string}
 */
function extractTitle($) {
    // Try various selectors for title
    const selectors = [
        'h1',
        'article h1',
        '.post-title',
        '.entry-title',
        '.article-title',
        '[class*="title"] h1',
        'title'
    ];

    for (const selector of selectors) {
        const element = $(selector).first();
        if (element.length > 0) {
            const text = element.text().trim();
            if (text.length > 0 && text.length < 300) {
                return text;
            }
        }
    }

    return 'Untitled Article';
}

/**
 * Extract the main content
 * @param {CheerioAPI} $ - Cheerio instance
 * @returns {string}
 */
function extractContent($) {
    // Remove unwanted elements
    $('script, style, nav, header, footer, aside, .sidebar, .comments, .advertisement, .ad, .social-share, .related-posts').remove();

    // Try various content selectors
    const selectors = [
        'article',
        '.post-content',
        '.entry-content',
        '.article-content',
        '.content',
        '.post-body',
        '[class*="content"]',
        'main'
    ];

    for (const selector of selectors) {
        const element = $(selector).first();
        if (element.length > 0) {
            const html = element.html();
            if (html && html.length > 200) {
                return cleanContent(html);
            }
        }
    }

    // Fallback: collect all paragraphs
    const paragraphs = [];
    $('p').each((i, elem) => {
        const text = $(elem).text().trim();
        if (text.length > 50) {
            paragraphs.push(`<p>${text}</p>`);
        }
    });

    return paragraphs.join('\n');
}

/**
 * Extract meta description
 * @param {CheerioAPI} $ - Cheerio instance
 * @returns {string}
 */
function extractDescription($) {
    // Try meta description
    const metaDesc = $('meta[name="description"]').attr('content');
    if (metaDesc) return metaDesc.trim();

    // Try og:description
    const ogDesc = $('meta[property="og:description"]').attr('content');
    if (ogDesc) return ogDesc.trim();

    // Fallback: first paragraph
    const firstP = $('article p, .content p, main p').first().text().trim();
    if (firstP.length > 50) {
        return firstP.slice(0, 200) + '...';
    }

    return '';
}

/**
 * Clean and normalize content HTML
 * @param {string} html - Raw HTML content
 * @returns {string}
 */
function cleanContent(html) {
    const $ = cheerio.load(html);
    
    // Remove empty elements
    $('*').each((i, elem) => {
        const $elem = $(elem);
        if ($elem.text().trim() === '' && !['img', 'br', 'hr'].includes(elem.tagName)) {
            $elem.remove();
        }
    });

    // Remove class and style attributes for cleaner output
    $('*').removeAttr('class').removeAttr('style').removeAttr('id');

    return $('body').html() || $.html();
}


