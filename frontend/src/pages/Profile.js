import React, { useState } from 'react';
import api from '../api/client';
import './Profile.css';

function Profile({ user, theme, accentColor, onThemeChange, onColorChange }) {
  const [fullName, setFullName] = useState(user.full_name || '');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      await api.updateProfile(fullName, user.avatar_url);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error('Failed to save profile:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleThemeChange = (newTheme) => {
    onThemeChange(newTheme);
  };

  const handleColorChange = (color) => {
    onColorChange(color);
  };

  const colors = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899'];

  return (
    <main className="profile-page">
      <div className="profile-container">
        <h1>Profile Settings</h1>

        <div className="profile-sections">
          <section className="profile-section">
            <h2>Account Information</h2>
            <div className="profile-info">
              <div className="info-item">
                <label>Email</label>
                <p className="info-value">{user.email}</p>
              </div>
              <div className="info-item">
                <label>Username</label>
                <p className="info-value">{user.username}</p>
              </div>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                />
              </div>
              <button className="save-btn" onClick={handleSaveProfile} disabled={saving}>
                {saving ? 'Saving...' : 'Save Profile'}
              </button>
              {saved && <p className="success-message">Profile saved successfully!</p>}
            </div>
          </section>

          <section className="profile-section">
            <h2>Display Preferences</h2>
            <div className="preferences">
              <div className="preference-group">
                <label>Theme</label>
                <div className="theme-options">
                  <button
                    className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
                    onClick={() => handleThemeChange('dark')}
                  >
                    ◐ Dark
                  </button>
                  <button
                    className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
                    onClick={() => handleThemeChange('light')}
                  >
                    ◑ Light
                  </button>
                </div>
              </div>

              <div className="preference-group">
                <label>Accent Color</label>
                <div className="color-palette">
                  {colors.map((color) => (
                    <button
                      key={color}
                      className={`color-btn ${accentColor === color ? 'active' : ''}`}
                      style={{ backgroundColor: color }}
                      onClick={() => handleColorChange(color)}
                      title={color}
                    >
                      {accentColor === color && '✓'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="profile-section">
            <h2>About</h2>
            <div className="about-info">
              <p>
                <strong>Cinemo</strong> is a modern streaming platform that brings movies and TV shows to all your devices.
              </p>
              <p>Version 1.0.0</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default Profile;
