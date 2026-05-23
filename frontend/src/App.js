import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import InstallPrompt from './components/InstallPrompt';
import Home from './pages/Home';
import Search from './pages/Search';
import Watch from './pages/Watch';
import Watchlist from './pages/Watchlist';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('dark');
  const [accentColor, setAccentColor] = useState('#3B82F6');
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('token');
    const savedTheme = localStorage.getItem('theme') || 'dark';
    const savedColor = localStorage.getItem('accentColor') || '#3B82F6';

    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
    }

    setTheme(savedTheme);
    setAccentColor(savedColor);
    applyTheme(savedTheme, savedColor);
    setLoading(false);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const applyTheme = (themeType, color) => {
    if (themeType === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }

    document.documentElement.style.setProperty('--color-accent', color);
    document.documentElement.style.setProperty('--color-accent-dark', adjustColor(color, -0.2));
  };

  const adjustColor = (color, percent) => {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.max(0, Math.min(255, (num >> 16) + amt));
    const G = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amt));
    const B = Math.max(0, Math.min(255, (num & 0x0000FF) + amt));
    return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
  };

  const handleLogin = (userData, token) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', token);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme, accentColor);
  };

  const handleColorChange = (newColor) => {
    setAccentColor(newColor);
    localStorage.setItem('accentColor', newColor);
    applyTheme(theme, newColor);
  };

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  return (
    <Router>
      <div className="app">
        <InstallPrompt />
        {user && <Header user={user} onLogout={handleLogout} />}
        <Routes>
          {!user ? (
            <>
              <Route path="/login" element={<Login onLogin={handleLogin} />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<Navigate to="/login" />} />
            </>
          ) : (
            <>
              <Route path="/" element={<Home user={user} />} />
              <Route path="/search" element={<Search />} />
              <Route path="/watch/:id" element={<Watch user={user} />} />
              <Route path="/watchlist" element={<Watchlist user={user} />} />
              <Route
                path="/profile"
                element={
                  <Profile
                    user={user}
                    theme={theme}
                    accentColor={accentColor}
                    onThemeChange={handleThemeChange}
                    onColorChange={handleColorChange}
                  />
                }
              />
              <Route path="*" element={<Navigate to="/" />} />
            </>
          )}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
