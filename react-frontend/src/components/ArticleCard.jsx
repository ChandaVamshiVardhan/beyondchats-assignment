import { Link } from 'react-router-dom';

function ArticleCard({ article, showVersions = true }) {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getInitials = (name) => {
    if (!name) return 'AU';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const hasEnhancedVersion = article.updated_versions && article.updated_versions.length > 0;

  return (
    <article className="article-card">
      {article.featured_image && (
        <img 
          src={article.featured_image} 
          alt={article.title}
          className="article-image"
          loading="lazy"
        />
      )}
      
      <div className="article-content">
        <div className="article-meta">
          <span className={`article-badge ${article.is_original ? 'badge-original' : 'badge-enhanced'}`}>
            {article.is_original ? '📝 Original' : '✨ Enhanced'}
          </span>
          <span className="article-date">{formatDate(article.published_at)}</span>
        </div>
        
        <h2 className="article-title">
          <Link to={`/article/${article.id}`}>{article.title}</Link>
        </h2>
        
        <p className="article-excerpt">{article.excerpt}</p>
        
        {article.tags && article.tags.length > 0 && (
          <div className="tags">
            {article.tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="tag">#{tag}</span>
            ))}
            {article.tags.length > 3 && (
              <span className="tag">+{article.tags.length - 3}</span>
            )}
          </div>
        )}

        {showVersions && hasEnhancedVersion && (
          <div className="version-tabs">
            <span className="version-tab active">Original</span>
            <Link 
              to={`/article/${article.updated_versions[0].id}`}
              className="version-tab"
            >
              Enhanced ✨
            </Link>
          </div>
        )}
        
        <div className="article-footer">
          <div className="article-author">
            <div className="author-avatar">{getInitials(article.author)}</div>
            <span className="author-name">{article.author || 'Anonymous'}</span>
          </div>
          <Link to={`/article/${article.id}`} className="read-more">
            Read more →
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ArticleCard;


