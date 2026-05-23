const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = {
  // Auth
  register: (email, username, password, fullName) =>
    fetch(`${API_BASE}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, username, password, full_name: fullName })
    }).then(r => r.json()),

  login: (email, password) =>
    fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    }).then(r => r.json()),

  // Content
  search: (query, type = 'all') => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE}/api/content/search?q=${query}&type=${type}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json());
  },

  getDetails: (id) => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE}/api/content/details/${id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json());
  },

  getTrending: () => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE}/api/content/trending`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json());
  },

  getRecommendations: () => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE}/api/content/recommendations`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json());
  },

  // Watchlist
  getWatchlist: () => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE}/api/watchlist`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json());
  },

  addToWatchlist: (contentId, contentType, title, posterUrl) => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE}/api/watchlist`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ content_id: contentId, content_type: contentType, title, poster_url: posterUrl })
    }).then(r => r.json());
  },

  removeFromWatchlist: (contentId) => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE}/api/watchlist/${contentId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json());
  },

  updateWatchProgress: (contentId, contentType, title, progressSeconds, durationSeconds) => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE}/api/watchlist/progress`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        content_id: contentId,
        content_type: contentType,
        title,
        progress_seconds: progressSeconds,
        duration_seconds: durationSeconds
      })
    }).then(r => r.json());
  },

  getWatchProgress: (contentId) => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE}/api/watchlist/history/${contentId}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json());
  },

  rateContent: (contentId, rating) => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE}/api/watchlist/rate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ content_id: contentId, rating })
    }).then(r => r.json());
  },

  // User
  getProfile: () => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE}/api/user/profile`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json());
  },

  updateProfile: (fullName, avatarUrl) => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE}/api/user/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ full_name: fullName, avatar_url: avatarUrl })
    }).then(r => r.json());
  },

  updatePreferences: (theme, primaryColor) => {
    const token = localStorage.getItem('token');
    return fetch(`${API_BASE}/api/user/preferences`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ theme, primary_color: primaryColor })
    }).then(r => r.json());
  }
};

export default api;
