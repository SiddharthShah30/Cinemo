import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ContentCard from '../components/ContentCard';
import api from '../api/client';
import './Search.css';

function Search() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState('all');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const data = await api.search(query, searchType);
      setResults(data.results || []);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleContentClick = (contentId) => {
    navigate(`/watch/${contentId}`);
  };

  return (
    <main className="search-page">
      <div className="search-container">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-group">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies, TV shows..."
              className="search-input"
            />
            <button type="submit" className="search-button" disabled={loading}>
              {loading ? '...' : '↵'}
            </button>
          </div>

          <div className="search-filters">
            <label>
              <input
                type="radio"
                value="all"
                checked={searchType === 'all'}
                onChange={(e) => setSearchType(e.target.value)}
              />
              All
            </label>
            <label>
              <input
                type="radio"
                value="movie"
                checked={searchType === 'movie'}
                onChange={(e) => setSearchType(e.target.value)}
              />
              Movies
            </label>
            <label>
              <input
                type="radio"
                value="tv"
                checked={searchType === 'tv'}
                onChange={(e) => setSearchType(e.target.value)}
              />
              TV Shows
            </label>
          </div>
        </form>

        {!searched && (
          <div className="search-empty">
            <p>Search for your favorite movies and TV shows</p>
          </div>
        )}

        {loading && <div className="search-loading">Searching...</div>}

        {searched && !loading && results.length === 0 && (
          <div className="search-empty">
            <p>No results found for "{query}"</p>
          </div>
        )}

        {results.length > 0 && (
          <div className="search-results">
            <p className="results-count">Found {results.length} results</p>
            <div className="content-grid">
              {results.map((content) => (
                <ContentCard
                  key={content.id}
                  content={content}
                  onClick={() => handleContentClick(content.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default Search;
