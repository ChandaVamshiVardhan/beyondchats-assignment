/**
 * Article Service
 * Handles communication with the Laravel API
 */

import axios from 'axios';

/**
 * Fetch the latest original article from the Laravel API
 * @param {string} apiUrl - Base URL of the Laravel API
 * @returns {Promise<Object>} - The latest article
 */
export async function fetchLatestArticle(apiUrl) {
    try {
        const response = await axios.get(`${apiUrl}/articles/latest`);
        
        if (response.data.success) {
            return response.data.data;
        }
        
        throw new Error(response.data.message || 'Failed to fetch latest article');
    } catch (error) {
        if (error.response?.status === 404) {
            return null;
        }
        throw error;
    }
}

/**
 * Publish an enhanced article to the Laravel API
 * @param {string} apiUrl - Base URL of the Laravel API
 * @param {Object} article - The enhanced article data
 * @returns {Promise<Object>} - The created article
 */
export async function publishEnhancedArticle(apiUrl, article) {
    try {
        // Add references to the content
        let contentWithReferences = article.content;
        
        if (article.references && article.references.length > 0) {
            contentWithReferences += '\n\n<hr>\n\n';
            contentWithReferences += '<h2>References</h2>\n';
            contentWithReferences += '<ul>\n';
            
            for (const ref of article.references) {
                contentWithReferences += `<li><a href="${ref.url}" target="_blank" rel="noopener noreferrer">${ref.title}</a></li>\n`;
            }
            
            contentWithReferences += '</ul>\n';
        }

        const response = await axios.post(`${apiUrl}/articles`, {
            title: article.title,
            content: contentWithReferences,
            excerpt: article.excerpt,
            author: article.author,
            tags: article.tags,
            is_original: false,
            parent_id: article.parent_id
        });
        
        if (response.data.success) {
            return response.data.data;
        }
        
        throw new Error(response.data.message || 'Failed to publish enhanced article');
    } catch (error) {
        throw error;
    }
}

/**
 * Fetch all articles with their enhanced versions
 * @param {string} apiUrl - Base URL of the Laravel API
 * @returns {Promise<Array>} - Array of articles with versions
 */
export async function fetchArticlesWithVersions(apiUrl) {
    try {
        const response = await axios.get(`${apiUrl}/articles/with-versions`);
        
        if (response.data.success) {
            return response.data.data;
        }
        
        throw new Error(response.data.message || 'Failed to fetch articles');
    } catch (error) {
        throw error;
    }
}


