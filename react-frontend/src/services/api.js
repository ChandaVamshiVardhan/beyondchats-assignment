/**
 * API Service for communicating with Laravel backend
 */

import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

/**
 * Fetch all articles with their enhanced versions
 * @returns {Promise<Array>}
 */
export async function fetchArticlesWithVersions() {
  try {
    const response = await api.get('/articles/with-versions');
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching articles:', error);
    throw error;
  }
}

/**
 * Fetch all articles with pagination
 * @param {Object} params - Query parameters
 * @returns {Promise<Object>}
 */
export async function fetchArticles(params = {}) {
  try {
    const response = await api.get('/articles', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching articles:', error);
    throw error;
  }
}

/**
 * Fetch a single article by ID
 * @param {number} id - Article ID
 * @returns {Promise<Object>}
 */
export async function fetchArticle(id) {
  try {
    const response = await api.get(`/articles/${id}`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching article:', error);
    throw error;
  }
}

/**
 * Fetch the latest article
 * @returns {Promise<Object>}
 */
export async function fetchLatestArticle() {
  try {
    const response = await api.get('/articles/latest');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching latest article:', error);
    throw error;
  }
}

export default api;


