import React from 'react';
import './ContentCard.css';

function ContentCard({ content, onImageLoad, onClick }) {
  const posterUrl = content.poster_url || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22300%22%3E%3Crect fill=%22%232a2a2a%22 width=%22200%22 height=%22300%22/%3E%3C/svg%3E';

  return (
    <div className="content-card" onClick={onClick}>
      <div className="content-image">
        <img
          src={posterUrl}
          alt={content.title}
          onLoad={onImageLoad}
          onError={(e) => {
            e.target.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22300%22%3E%3Crect fill=%22%232a2a2a%22 width=%22200%22 height=%22300%22/%3E%3C/svg%3E';
          }}
        />
        <div className="content-overlay">
          <button className="play-button">▶</button>
        </div>
      </div>
      <div className="content-info">
        <h3 className="content-title">{content.title}</h3>
        {content.rating && <p className="content-rating">★ {content.rating}</p>}
      </div>
    </div>
  );
}

export default ContentCard;
