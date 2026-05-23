import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client';
import './Watch.css';

function Watch({ user }) {
  const { id } = useParams();
  const [content, setContent] = useState(null);
  const [progress, setProgress] = useState(0);
  const [rating, setRating] = useState(0);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const [contentData, progressData] = await Promise.all([
          api.getDetails(id),
          api.getWatchProgress(id)
        ]);

        setContent(contentData);
        if (progressData.progress_seconds) {
          setProgress(progressData.progress_seconds);
        }
      } catch (error) {
        console.error('Failed to fetch content:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, [id]);

  const handleAddToWatchlist = async () => {
    try {
      await api.addToWatchlist(id, content.box_type === 1 ? 'movie' : 'tv', content.title, content.poster_url);
      setInWatchlist(true);
    } catch (error) {
      console.error('Failed to add to watchlist:', error);
    }
  };

  const handleRate = async (ratingValue) => {
    try {
      await api.rateContent(id, ratingValue);
      setRating(ratingValue);
    } catch (error) {
      console.error('Failed to rate content:', error);
    }
  };

  const handlePlayerEvent = async (eventData) => {
    try {
      const { currentTime, duration } = eventData;
      await api.updateWatchProgress(id, content.box_type === 1 ? 'movie' : 'tv', content.title, Math.round(currentTime), Math.round(duration));
      setProgress(Math.round(currentTime));
    } catch (error) {
      console.error('Failed to update progress:', error);
    }
  };

  if (loading) {
    return <div className="watch-loading">Loading content...</div>;
  }

  if (!content) {
    return <div className="watch-error">Content not found</div>;
  }

  const posterUrl = content.poster_url || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22150%22%3E%3Crect fill=%22%232a2a2a%22 width=%22100%22 height=%22150%22/%3E%3C/svg%3E';

  return (
    <main className="watch-page">
      <div className="watch-container">
        <div className="watch-player">
          <iframe
            src={`https://www.vidking.net/embed/${content.box_type === 1 ? 'movie' : 'tv'}/${id}?color=3B82F6&autoPlay=true&progress=${Math.round(progress)}`}
            width="100%"
            height="600"
            frameBorder="0"
            allowFullScreen
            title={content.title}
            onLoad={() => {
              window.addEventListener('message', (event) => {
                if (typeof event.data === 'string') {
                  try {
                    const data = JSON.parse(event.data);
                    if (data.currentTime) {
                      handlePlayerEvent(data);
                    }
                  } catch (e) {
                    // Handle non-JSON messages
                  }
                }
              });
            }}
          ></iframe>
        </div>

        <div className="watch-details">
          <div className="details-header">
            <div className="details-poster">
              <img src={posterUrl} alt={content.title} />
            </div>
            <div className="details-info">
              <h1 className="content-title">{content.title}</h1>
              <p className="content-description">{content.description}</p>

              {content.rating && (
                <div className="content-rating">
                  <span className="rating-value">★ {content.rating.toFixed(1)}</span>
                </div>
              )}

              {content.release_date && (
                <p className="content-meta">Released: {new Date(content.release_date).getFullYear()}</p>
              )}

              <div className="content-actions">
                <button
                  className={`action-btn ${inWatchlist ? 'active' : ''}`}
                  onClick={handleAddToWatchlist}
                >
                  {inWatchlist ? '✓ In Watchlist' : '+ Watchlist'}
                </button>
              </div>

              <div className="content-rating-input">
                <p>Rate this content:</p>
                <div className="rating-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      className={`star-btn ${rating >= star ? 'active' : ''}`}
                      onClick={() => handleRate(star)}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Watch;
