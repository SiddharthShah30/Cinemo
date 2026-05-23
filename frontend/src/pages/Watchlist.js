import React, { useState, useEffect } from 'react';
import ContentCard from '../components/ContentCard';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import './Watchlist.css';

function Watchlist({ user }) {
  const navigate = useNavigate();
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWatchlist = async () => {
      try {
        const data = await api.getWatchlist();
        setWatchlist(data || []);
      } catch (error) {
        console.error('Failed to fetch watchlist:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchWatchlist();
  }, []);

  const handleRemove = async (contentId) => {
    try {
      await api.removeFromWatchlist(contentId);
      setWatchlist(watchlist.filter(item => item.content_id !== contentId));
    } catch (error) {
      console.error('Failed to remove from watchlist:', error);
    }
  };

  const handleContentClick = (contentId) => {
    navigate(`/watch/${contentId}`);
  };

  if (loading) {
    return <div className="watchlist-loading">Loading your watchlist...</div>;
  }

  return (
    <main className="watchlist-page">
      <div className="watchlist-container">
        <h1>My Watchlist</h1>

        {watchlist.length === 0 ? (
          <div className="watchlist-empty">
            <p>Your watchlist is empty</p>
            <p>Start adding movies and TV shows to your watchlist</p>
          </div>
        ) : (
          <>
            <p className="watchlist-count">{watchlist.length} items</p>
            <div className="watchlist-grid">
              {watchlist.map((item) => (
                <div key={item.content_id} className="watchlist-item">
                  <ContentCard
                    content={item}
                    onClick={() => handleContentClick(item.content_id)}
                  />
                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(item.content_id)}
                    title="Remove from watchlist"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default Watchlist;
