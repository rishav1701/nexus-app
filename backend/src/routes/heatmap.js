import express from 'express';
import { db } from '../config/database.js';

const router = express.Router();

// Get heatmap data by region
router.get('/data', async (req, res) => {
  try {
    const { category, region } = req.query;

    let query = 'SELECT * FROM heatmap_data WHERE 1=1';
    const params = [];

    if (category) {
      params.push(category);
      query += ` AND category = $${params.length}`;
    }

    if (region) {
      params.push(region);
      query += ` AND region_name = $${params.length}`;
    }

    query += ' ORDER BY severity_score DESC LIMIT 500';

    const data = await db.any(query, params);

    res.json(data);
  } catch (error) {
    console.error('Heatmap data error:', error);
    res.status(500).json({ error: 'Failed to fetch heatmap data' });
  }
});

// Get heatmap summary
router.get('/summary', async (req, res) => {
  try {
    const summary = await db.any(
      `SELECT category, 
        COUNT(*) as case_count,
        AVG(severity_score) as avg_severity,
        MAX(severity_score) as max_severity
       FROM heatmap_data
       GROUP BY category
       ORDER BY case_count DESC`
    );

    res.json(summary);
  } catch (error) {
    console.error('Heatmap summary error:', error);
    res.status(500).json({ error: 'Failed to fetch summary' });
  }
});

// Add heatmap data
router.post('/add', async (req, res) => {
  try {
    const { regionName, location, category, severity, dataSource, caseCount } = req.body;

    const heatmapData = await db.one(
      `INSERT INTO heatmap_data (region_name, latitude, longitude, category, severity_score, data_source, case_count)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [regionName, location.lat, location.lng, category, severity, dataSource, caseCount]
    );

    res.status(201).json(heatmapData);
  } catch (error) {
    console.error('Add heatmap data error:', error);
    res.status(500).json({ error: 'Failed to add heatmap data' });
  }
});

export default router;
