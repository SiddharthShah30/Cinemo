import express from 'express';
import { query } from '../db/db.js';
import { verifyToken } from './auth.js';

const router = express.Router();

// Get watchlist
router.get('/', verifyToken, async (req, res) => {
  try {
    const result = await query(
      'SELECT id, content_id, content_type, title, poster_url, added_at FROM watchlist WHERE user_id = $1 ORDER BY added_at DESC',
      [req.userId]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch watchlist' });
  }
});

// Add to watchlist
router.post('/', verifyToken, async (req, res) => {
  try {
    const { content_id, content_type, title, poster_url } = req.body;

    if (!content_id || !content_type) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await query(
      'INSERT INTO watchlist (user_id, content_id, content_type, title, poster_url) VALUES ($1, $2, $3, $4, $5) ON CONFLICT (user_id, content_id) DO UPDATE SET added_at = CURRENT_TIMESTAMP RETURNING id, content_id, content_type, title, poster_url, added_at',
      [req.userId, content_id, content_type, title, poster_url]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add to watchlist' });
  }
});

// Remove from watchlist
router.delete('/:content_id', verifyToken, async (req, res) => {
  try {
    const { content_id } = req.params;

    await query('DELETE FROM watchlist WHERE user_id = $1 AND content_id = $2', [req.userId, content_id]);

    res.json({ message: 'Removed from watchlist' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove from watchlist' });
  }
});

// Update watch progress
router.post('/progress', verifyToken, async (req, res) => {
  try {
    const { content_id, content_type, title, progress_seconds, duration_seconds } = req.body;

    if (!content_id || typeof progress_seconds !== 'number') {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const progress_percentage = duration_seconds ? Math.round((progress_seconds / duration_seconds) * 100) : 0;

    const result = await query(
      `INSERT INTO watch_history (user_id, content_id, content_type, title, progress_seconds, duration_seconds, progress_percentage)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (user_id, content_id)
       DO UPDATE SET progress_seconds = $5, progress_percentage = $7, watched_at = CURRENT_TIMESTAMP
       RETURNING id, content_id, progress_seconds, progress_percentage, watched_at`,
      [req.userId, content_id, content_type, title, progress_seconds, duration_seconds, progress_percentage]
    );

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update watch progress' });
  }
});

// Get watch history
router.get('/history/:content_id', verifyToken, async (req, res) => {
  try {
    const { content_id } = req.params;

    const result = await query(
      'SELECT id, content_id, progress_seconds, duration_seconds, progress_percentage, watched_at FROM watch_history WHERE user_id = $1 AND content_id = $2',
      [req.userId, content_id]
    );

    if (result.rows.length === 0) {
      return res.json({ progress_seconds: 0, progress_percentage: 0 });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch watch history' });
  }
});

// Add rating
router.post('/rate', verifyToken, async (req, res) => {
  try {
    const { content_id, rating } = req.body;

    if (!content_id || !rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Invalid rating (1-5)' });
    }

    const result = await query(
      `INSERT INTO ratings (user_id, content_id, rating)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, content_id)
       DO UPDATE SET rating = $3
       RETURNING id, content_id, rating`,
      [req.userId, content_id, rating]
    );

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save rating' });
  }
});

export default router;
