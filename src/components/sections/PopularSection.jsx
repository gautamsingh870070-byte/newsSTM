import React from 'react';
import '../../styles/Sections.css';
import '../../styles/PopularSection.css';

function PopularSection({ popular, mostRead, onOpenShare, onOpenReport, onOpenArticle, onToast }) {
  const hasPopular = popular && popular.length > 0;
  const hasMostRead = mostRead && mostRead.length > 0;

  if (!hasPopular && !hasMostRead) return null;

  const LARAVEL_BASE = import.meta.env.VITE_LARAVEL_URL || 'http://127.0.0.1:8000';

  const resolveImg = (src) => {
    if (!src) return '';
    if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('//')) return src;
    return `${LARAVEL_BASE}/public/${src.replace(/^\/+/, '')}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Just now';
    try {
      return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    } catch { return 'Recent'; }
  };

  const handleClick = (art) => {
    if (onOpenArticle) {
      onOpenArticle(art);
    } else {
      const event = new CustomEvent('openArticle', { detail: art });
      window.dispatchEvent(event);
    }
  };

  const RankedItem = ({ art, index, accentColor }) => {
    const imgSrc = resolveImg(art.post_image);
    const catColor = art.category?.color || accentColor;

    return (
      <div
        className="popular-item"
        onClick={() => handleClick(art)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleClick(art)}
      >
        {/* Rank Number */}
        <span className="popular-rank" style={{ color: accentColor }}>
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Thumbnail */}
        {imgSrc ? (
          <div className="popular-thumb-wrap">
            <img
              src={imgSrc}
              alt={art.title}
              className="popular-thumb"
              loading="lazy"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>
        ) : (
          <div className="popular-thumb-placeholder" style={{ background: `${catColor}22` }}>
            <span style={{ fontSize: '1.5rem' }}>📰</span>
          </div>
        )}

        {/* Text */}
        <div className="popular-text">
          <span className="popular-cat-badge" style={{ backgroundColor: catColor }}>
            {art.category?.name || 'News'}
          </span>
          <h4 className="popular-title">{art.title}</h4>
          <div className="popular-meta">
            <span>🗓️ {formatDate(art.created_at)}</span>
            {art.views ? <span>👁️ {art.views}</span> : null}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="section-wrapper animate-fade-in">
      <div className="popular-dual-grid">

        {/* Column 1: Popular News */}
        {hasPopular && (
          <div className="popular-column">
            <div className="section-header">
              <div className="section-title-box">
                <span className="section-icon">⭐</span>
                <h2 className="section-title">Popular News</h2>
              </div>
              <span className="badge" style={{ backgroundColor: '#0d9488', color: '#fff' }}>
                Most Liked
              </span>
            </div>
            <div className="popular-list">
              {popular.slice(0, 6).map((art, i) => (
                <RankedItem key={art.id || i} art={art} index={i} accentColor="#0d9488" />
              ))}
            </div>
          </div>
        )}

        {/* Column 2: Most Read News */}
        {hasMostRead && (
          <div className="popular-column">
            <div className="section-header">
              <div className="section-title-box">
                <span className="section-icon">📈</span>
                <h2 className="section-title">Most Read News</h2>
              </div>
              <span className="badge" style={{ backgroundColor: '#ec4899', color: '#fff' }}>
                Top Viewed
              </span>
            </div>
            <div className="popular-list">
              {mostRead.slice(0, 6).map((art, i) => (
                <RankedItem key={art.id || i} art={art} index={i} accentColor="#ec4899" />
              ))}
            </div>
          </div>
        )}

        {/* If only popular exists — show popular as full width ranked list */}
        {hasPopular && !hasMostRead && (
          <div className="popular-column">
            <div className="section-header">
              <div className="section-title-box">
                <span className="section-icon">📈</span>
                <h2 className="section-title">Also Popular</h2>
              </div>
            </div>
            <div className="popular-list">
              {popular.slice(6, 12).map((art, i) => (
                <RankedItem key={art.id || i} art={art} index={i + 6} accentColor="#7c3aed" />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default PopularSection;
