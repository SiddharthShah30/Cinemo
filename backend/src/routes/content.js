import express from 'express';
import axios from 'axios';
import { query } from '../db/db.js';
import { verifyToken } from './auth.js';

const router = express.Router();

const SHOWBOX_API = process.env.SHOWBOX_API_BASE || 'https://mbpapi.shegu.net/api/api_client/index/';

// Search content
router.get('/search', async (req, res) => {
  try {
    const { q, type = 'all' } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'Search query required' });
    }

    // Call ShowBox API
    const response = await axios.get(`${SHOWBOX_API}search`, {
      params: {
        keyword: q,
        type: type === 'all' ? '' : type,
        childMode: process.env.SHOWBOX_CHILD_MODE || 0,
        appVersion: process.env.SHOWBOX_VERSION || '11.5'
      },
      timeout: 10000
    });

    res.json({
      query: q,
      type,
      results: response.data.data || []
    });
  } catch (error) {
    console.error('Search error:', error.message);
    res.status(500).json({ error: 'Search failed', details: error.message });
  }
});

// Get content details
router.get('/details/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const response = await axios.get(`${SHOWBOX_API}detail`, {
      params: {
        id,
        childMode: process.env.SHOWBOX_CHILD_MODE || 0
      },
      timeout: 10000
    });

    res.json(response.data.data || {});
  } catch (error) {
    console.error('Details error:', error.message);
    res.status(500).json({ error: 'Failed to fetch content details' });
  }
});

// Get trending content
router.get('/trending', async (req, res) => {
  try {
    const { type = 'movie', page = 1 } = req.query;

    const response = await axios.get(`${SHOWBOX_API}homePage`, {
      params: {
        childMode: process.env.SHOWBOX_CHILD_MODE || 0
      },
      timeout: 10000
    });

    // Filter by type if specified
    const data = response.data.data || [];
    const filtered = type === 'all' ? data : data.filter(item => item.box_type === (type === 'movie' ? 1 : 2));

    res.json({
      type,
      trending: filtered.slice(0, 20)
    });
  } catch (error) {
    console.error('Trending error:', error.message);
    res.status(500).json({ error: 'Failed to fetch trending content' });
  }
});

// Get play links (for direct streaming info)
router.post('/play/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;

    // For now, return TMDB ID format for Vidking Player
    // In production, you would fetch actual play links from ShowBox
    res.json({
      id,
      tmdbId: id,
      playerUrl: `https://www.vidking.net/embed/movie/${id}`,
      sources: [
        {
          quality: '1080p',
          url: `https://www.vidking.net/embed/movie/${id}`
        }
      ]
    });
  } catch (error) {
    console.error('Play error:', error.message);
    res.status(500).json({ error: 'Failed to get play links' });
  }
});

// Get recommendations (based on watch history)
router.get('/recommendations', verifyToken, async (req, res) => {
  try {
    const limit = req.query.limit || 10;

    // Get user's watch history
    const historyResult = await query(
      'SELECT content_id FROM watch_history WHERE user_id = $1 ORDER BY watched_at DESC LIMIT 5',
      [req.userId]
    );

    if (historyResult.rows.length === 0) {
      // Return trending if no history
      const trendingRes = await axios.get(`${SHOWBOX_API}homePage`, {
        params: { childMode: process.env.SHOWBOX_CHILD_MODE || 0 },
        timeout: 10000
      });

      return res.json({
        recommendations: (trendingRes.data.data || []).slice(0, limit)
      });
    }

    // Use first content ID to find similar content
    const similarRes = await axios.get(`${SHOWBOX_API}detail`, {
      params: { id: historyResult.rows[0].content_id },
      timeout: 10000
    });

    res.json({
      recommendations: [similarRes.data.data || {}]
    });
  } catch (error) {
    console.error('Recommendations error:', error.message);
    res.status(500).json({ error: 'Failed to fetch recommendations' });
  }
});

export default router;
