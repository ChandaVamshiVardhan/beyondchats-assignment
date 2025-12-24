import { useState, useEffect } from 'react';
import ArticleCard from '../components/ArticleCard';
import { fetchArticlesWithVersions } from '../services/api';

function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchArticlesWithVersions();
      setArticles(data);
    } catch (err) {
      console.error('Failed to load articles:', err);
      setError('Failed to load articles. Please make sure the Laravel API is running.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading articles...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">
          <div className="error-icon">⚠️</div>
          <h2>Oops!</h2>
          <p>{error}</p>
          <button onClick={loadArticles} className="version-tab" style={{ marginTop: '1rem' }}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="page-header">
        <h1 className="page-title">BeyondChats Articles</h1>
        <p className="page-subtitle">
          Explore our collection of original articles and their AI-enhanced versions. 
          See the power of intelligent content optimization.
        </p>
      </header>

      {articles.length === 0 ? (
        <div className="error">
          <div className="error-icon">📭</div>
          <h2>No Articles Yet</h2>
          <p>Run the Laravel seeder to populate the database with articles.</p>
          <code style={{ 
            display: 'block', 
            marginTop: '1rem', 
            padding: '1rem', 
            background: 'var(--color-bg-card)', 
            borderRadius: 'var(--radius-md)',
            color: 'var(--color-accent-light)'
          }}>
            php artisan db:seed
          </code>
        </div>
      ) : (
        <div className="articles-grid">
          {articles.map(article => (
            <ArticleCard 
              key={article.id} 
              article={article}
              showVersions={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;


