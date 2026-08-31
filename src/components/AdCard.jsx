import React, { useState, useEffect } from 'react';
import '../styles/AdCard.css';

function AdCard({ ad, ads, onToast }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (ads && ads.length > 1) {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % ads.length);
      }, 5000); // Change ad every 5 seconds
      return () => clearInterval(timer);
    }
  }, [ads]);

  const currentAd = (ads && ads.length > 0) ? ads[currentIndex] : ad;

  if (!currentAd) return null;

  const handleAdClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    let link = currentAd.ctaLink || currentAd.link || currentAd.ad_url;
    
    // Only default to Pandit Ji App if the specific Pandit Ji ad is being clicked and it has no link
    if ((!link || link === '#') && currentAd.advertiser === 'Pandit Ji App') {
      link = 'https://panditjiapp.com/';
    }

    if (link && link !== '#') {
      window.open(link, '_blank', 'noopener,noreferrer');
    }
    if (onToast) {
      onToast(`Visiting sponsor: ${currentAd.advertiser || 'Brand Partner'}...`, 'info');
    }
  };

  const bannerUrl = currentAd.bannerUrl || currentAd.image || currentAd.ad_banner;
  const headline = currentAd.headline || currentAd.title || currentAd.ad_title || 'Sponsored Advertisement';
  const description = currentAd.description || currentAd.ad_description || '';
  const ctaText = currentAd.ctaText || 'Learn More';

  return (
    <div className="ad-card-wrapper animate-fade-in">
      <div className="ad-card glass-panel" onClick={handleAdClick} role="button" tabIndex={0}>
        <div className="ad-header">
          <span className="ad-sponsor-badge">
            {currentAd.type === 'party' ? '📢 Political Campaign Ad' : '✨ Brand Partner Ad'}
          </span>
          <span className="ad-advertiser-name">{currentAd.advertiser || 'Sponsored'}</span>
        </div>

        <div className="ad-body">
          {bannerUrl && (
            <div className="ad-img-box">
              <img 
                src={bannerUrl} 
                alt={headline} 
                className="ad-banner-img"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop';
                }} 
              />
            </div>
          )}

          <div className="ad-content-box">
            <h4 className="ad-headline">{headline}</h4>
            {description && <p className="ad-desc">{description}</p>}
            
            <div className="ad-cta-row">
              <button type="button" className="ad-cta-btn" onClick={handleAdClick}>
                {ctaText} ↗
              </button>
              <span className="ad-disclaimer">Sponsored content displayed via Dailyhunt Ad Engine</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdCard;
