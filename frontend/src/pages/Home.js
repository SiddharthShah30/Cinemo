import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ContentCard from '../components/ContentCard';
import api from '../api/client';
import './Home.css';

function Home({ user }) {
  const navigate = useNavigate();
  const [trending, setTrending] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const [trendingRes, recommendationsRes] = await Promise.all([
          api.getTrending(),
          api.getRecommendations()
        ]);

        setTrending(trendingRes.trending || []);
        setRecommendations(recommendationsRes.recommendations || []);
      } catch (error) {
        console.error('Failed to fetch content:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  const handleContentClick = (contentId) => {
    navigate(`/watch/${contentId}`);
  };

  if (loading) {
    return <div className="home-loading">Loading content...</div>;
  }

  return (
    <main className="home">
      <section className="home-hero">
        <div className="hero-content">
          <h1>Welcome back, {user.username}</h1>
          <p>Discover unlimited movies and TV shows</p>
        </div>
      </section>

      {recommendations.length > 0 && (
        <section className="home-section">
          <h2>Recommended For You</h2>
          <div className="content-grid">
            {recommendations.slice(0, 8).map((content) => (
              <ContentCard
                key={content.id}
                content={content}
                onClick={() => handleContentClick(content.id)}
              />
            ))}
          </div>
        </section>
      )}

      <section className="home-section">
        <h2>Trending Now</h2>
        <div className="content-grid">
          {trending.slice(0, 12).map((content) => (
            <ContentCard
              key={content.id}
              content={content}
              onClick={() => handleContentClick(content.id)}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
