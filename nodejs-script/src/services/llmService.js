/**
 * LLM Service
 * Uses OpenAI to enhance articles based on competitor content
 */

import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

/**
 * Enhance an article using LLM based on competitor articles
 * @param {Object} originalArticle - The original article
 * @param {Array} competitorArticles - Array of scraped competitor articles
 * @returns {Promise<Object>} - Enhanced content and excerpt
 */
export async function enhanceArticle(originalArticle, competitorArticles) {
    // If no API key, use a simple enhancement
    if (!process.env.OPENAI_API_KEY) {
        console.log('   ⚠️ No OpenAI API key found. Using basic enhancement...');
        return basicEnhancement(originalArticle, competitorArticles);
    }

    try {
        const competitorSummary = competitorArticles.map((article, index) => 
            `\n--- Competitor Article ${index + 1} ---\n` +
            `Title: ${article.title}\n` +
            `Description: ${article.description}\n` +
            `Content Preview: ${article.content.slice(0, 1000)}...`
        ).join('\n');

        const prompt = `You are an expert content editor. Your task is to enhance an existing article based on insights from competitor articles that rank well on Google.

ORIGINAL ARTICLE:
Title: ${originalArticle.title}
Content:
${originalArticle.content}

COMPETITOR ARTICLES (for reference and inspiration):
${competitorSummary}

TASK:
1. Analyze the competitor articles to understand what makes them rank well
2. Enhance the original article by:
   - Improving structure and formatting
   - Adding more relevant information and insights
   - Making it more comprehensive and valuable
   - Using better headings and subheadings
   - Improving readability and flow
3. Keep the core message and topic of the original article
4. Make it SEO-friendly while keeping it natural

OUTPUT FORMAT:
Provide the enhanced article in HTML format (using <h2>, <h3>, <p>, <ul>, <li>, <strong>, <em> tags).
Also provide a brief excerpt (1-2 sentences summarizing the article).

IMPORTANT:
- Do NOT copy content directly from competitor articles
- Maintain the original article's voice and perspective
- Make improvements based on what works in competitor articles
- The enhanced version should be clearly better than the original`;

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [
                {
                    role: 'system',
                    content: 'You are an expert content strategist and SEO specialist. You enhance articles to make them more comprehensive, engaging, and valuable while maintaining originality.'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 4000
        });

        const response = completion.choices[0].message.content;

        // Parse the response to extract content and excerpt
        return parseEnhancedContent(response);

    } catch (error) {
        console.error('   ⚠️ LLM enhancement failed:', error.message);
        console.log('   Falling back to basic enhancement...');
        return basicEnhancement(originalArticle, competitorArticles);
    }
}

/**
 * Parse the LLM response to extract content and excerpt
 * @param {string} response - The LLM response
 * @returns {Object} - Parsed content and excerpt
 */
function parseEnhancedContent(response) {
    // Try to extract excerpt if marked
    let excerpt = '';
    let content = response;

    // Look for excerpt section
    const excerptMatch = response.match(/EXCERPT:?\s*(.+?)(?=\n\n|<h|$)/is);
    if (excerptMatch) {
        excerpt = excerptMatch[1].trim();
        content = response.replace(excerptMatch[0], '').trim();
    }

    // If no explicit excerpt, generate one from first paragraph
    if (!excerpt) {
        const firstP = content.match(/<p>(.+?)<\/p>/is);
        if (firstP) {
            excerpt = firstP[1].replace(/<[^>]+>/g, '').slice(0, 200);
            if (excerpt.length === 200) excerpt += '...';
        }
    }

    // Clean up content
    content = content
        .replace(/^```html\s*/i, '')
        .replace(/```\s*$/i, '')
        .trim();

    return { content, excerpt };
}

/**
 * Basic enhancement when LLM is not available
 * @param {Object} originalArticle - The original article
 * @param {Array} competitorArticles - Competitor articles
 * @returns {Object} - Enhanced content and excerpt
 */
function basicEnhancement(originalArticle, competitorArticles) {
    // Add a note about the analysis
    const analysisNote = `
<div class="enhancement-note">
    <p><strong>This article has been enhanced</strong> based on analysis of top-ranking content on this topic.</p>
</div>
`;

    // Add key insights section from competitors
    const insights = competitorArticles
        .filter(a => a.description)
        .map(a => `<li>${a.description}</li>`)
        .join('\n');

    const insightsSection = insights ? `
<h2>Key Industry Insights</h2>
<p>Based on analysis of leading articles in this space, here are additional insights:</p>
<ul>
${insights}
</ul>
` : '';

    const enhancedContent = `
${analysisNote}
${originalArticle.content}
${insightsSection}
`;

    return {
        content: enhancedContent.trim(),
        excerpt: originalArticle.excerpt || 'An enhanced version of the original article with additional insights from industry-leading sources.'
    };
}


