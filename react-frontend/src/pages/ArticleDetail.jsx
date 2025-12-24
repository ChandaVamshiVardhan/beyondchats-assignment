import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchArticle } from '../services/api';

function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeVersion, setActiveVersion] = useState('current');

  useEffect(() => {
    loadArticle();
  }, [id]);

  const loadArticle = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchArticle(id);
      setArticle(data);
    } catch (err) {
      console.error('Failed to load article:', err);
      setError('Article not found or failed to load.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getInitials = (name) => {
    if (!name) return 'AU';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading article...</p>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="container">
        <div className="error">
          <div className="error-icon">📄</div>
          <h2>Article Not Found</h2>
          <p>{error}</p>
          <Link to="/" className="version-tab" style={{ marginTop: '1rem', display: 'inline-block' }}>
            ← Back to Articles
          </Link>
        </div>
      </div>
    );
  }

  const hasParent = article.parent !== null;
  const hasVersions = article.updated_versions && article.updated_versions.length > 0;

  return (
    <div className="container">
      <article className="article-detail">
        <Link to="/" className="back-button">
          ← Back to Articles
        </Link>

        <header className="article-detail-header">
          <div className="article-meta" style={{ marginBottom: 'var(--space-lg)' }}>
            <span className={`article-badge ${article.is_original ? 'badge-original' : 'badge-enhanced'}`}>
              {article.is_original ? '📝 Original Article' : '✨ Enhanced Version'}
            </span>
          </div>

          <h1 className="article-detail-title">{article.title}</h1>

          <div className="article-detail-meta">
            <div className="article-author">
              <div className="author-avatar">{getInitials(article.author)}</div>
              <span>{article.author || 'Anonymous'}</span>
            </div>
            <span>•</span>
            <span>{formatDate(article.published_at)}</span>
            {article.source_url && (
              <>
                <span>•</span>
                <a href={article.source_url} target="_blank" rel="noopener noreferrer">
                  Original Source ↗
                </a>
              </>
            )}
          </div>

          {/* Version Toggle */}
          {(hasParent || hasVersions) && (
            <div className="version-tabs" style={{ marginTop: 'var(--space-lg)' }}>
              {hasParent ? (
                <>
                  <button
                    className="version-tab"
                    onClick={() => navigate(`/article/${article.parent.id}`)}
                  >
                    📝 Original
                  </button>
                  <button className="version-tab active">
                    ✨ Enhanced
                  </button>
                </>
              ) : hasVersions && (
                <>
                  <button className="version-tab active">
                    📝 Original
                  </button>
                  <button
                    className="version-tab"
                    onClick={() => navigate(`/article/${article.updated_versions[0].id}`)}
                  >
                    ✨ Enhanced
                  </button>
                </>
              )}
            </div>
          )}
        </header>

        {article.featured_image && (
          <img 
            src={article.featured_image} 
            alt={article.title}
            className="article-detail-image"
          />
        )}

        <div 
          className="article-detail-content"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {article.tags && article.tags.length > 0 && (
          <div className="tags" style={{ marginTop: 'var(--space-xl)' }}>
            {article.tags.map((tag, index) => (
              <span key={index} className="tag">#{tag}</span>
            ))}
          </div>
        )}

        {/* Related Versions Section */}
        {(hasParent || hasVersions) && (
          <div style={{ 
            marginTop: 'var(--space-2xl)', 
            padding: 'var(--space-lg)', 
            background: 'var(--color-bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-border)'
          }}>
            <h3 style={{ marginBottom: 'var(--space-md)' }}>
              {hasParent ? 'Original Version' : 'Enhanced Version Available'}
            </h3>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-md)' }}>
              {hasParent 
                ? 'This is an AI-enhanced version. View the original article below.'
                : 'An AI-enhanced version of this article is available.'
              }
            </p>
            <Link 
              to={`/article/${hasParent ? article.parent.id : article.updated_versions[0].id}`}
              className="version-tab"
              style={{ display: 'inline-block' }}
            >
              View {hasParent ? 'Original' : 'Enhanced'} Version →
            </Link>
          </div>
        )}
      </article>
    </div>
  );
}

export default ArticleDetail;


