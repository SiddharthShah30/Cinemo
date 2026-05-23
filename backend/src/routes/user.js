import express from 'express';
import { query } from '../db/db.js';
import { verifyToken } from './auth.js';

const router = express.Router();

// Get current user
router.get('/profile', verifyToken, async (req, res) => {
  try {
    const result = await query('SELECT id, email, username, full_name, avatar_url, theme, primary_color, created_at FROM users WHERE id = $1', [req.userId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update user preferences
router.put('/preferences', verifyToken, async (req, res) => {
  try {
    const { theme, primary_color } = req.body;

    const result = await query(
      'UPDATE users SET theme = COALESCE($1, theme), primary_color = COALESCE($2, primary_color), updated_at = CURRENT_TIMESTAMP WHERE id = $3 RETURNING id, theme, primary_color',
      [theme || null, primary_color || null, req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update preferences' });
  }
});

// Update profile
router.put('/profile', verifyToken, async (req, res) => {
  try {
    const { full_name, avatar_url } = req.body;

    const result = await query(
      'UPDATE users SET full_name = COALESCE($1, full_name), avatar_url = COALESCE($2, avatar_url), updated_at = CURRENT_TIMESTAMP WHERE id = $3 RETURNING id, email, username, full_name, avatar_url',
      [full_name || null, avatar_url || null, req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

export default router;
