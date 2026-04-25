import express from 'express';
import { db } from '../config/database.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// List available food donations
router.get('/', async (req, res) => {
  try {
    const { category, status } = req.query;

    let query = 'SELECT f.*, u.first_name, u.last_name FROM food_donations f JOIN users u ON f.donor_id = u.id WHERE 1=1';
    const params = [];

    if (category) {
      params.push(category);
      query += ` AND f.food_type = $${params.length}`;
    }

    if (status || status === 'available') {
      params.push(status || 'available');
      query += ` AND f.status = $${params.length}`;
    }

    query += ' ORDER BY f.created_at DESC LIMIT 100';

    const donations = await db.any(query, params);

    res.json(donations);
  } catch (error) {
    console.error('List donations error:', error);
    res.status(500).json({ error: 'Failed to fetch donations' });
  }
});

// Create food donation listing
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { foodType, quantity, unit, expirationDate, location, address } = req.body;

    const donation = await db.one(
      `INSERT INTO food_donations (donor_id, food_type, quantity, unit, expiration_date, 
        location_latitude, location_longitude, pickup_address)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [req.user.userId, foodType, quantity, unit, expirationDate, location.lat, location.lng, address]
    );

    res.status(201).json(donation);
  } catch (error) {
    console.error('Create donation error:', error);
    res.status(500).json({ error: 'Failed to create donation' });
  }
});

// Assign volunteer for delivery
router.put('/:donationId/assign-volunteer', authMiddleware, async (req, res) => {
  try {
    const { volunteerId } = req.body;

    const donation = await db.one(
      `UPDATE food_donations 
       SET assigned_volunteer_id = $2, status = 'assigned', updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING *`,
      [req.params.donationId, volunteerId]
    );

    res.json(donation);
  } catch (error) {
    console.error('Assign volunteer error:', error);
    res.status(500).json({ error: 'Failed to assign volunteer' });
  }
});

// Mark as delivered
router.put('/:donationId/deliver', authMiddleware, async (req, res) => {
  try {
    const { photoUrl } = req.body;

    const donation = await db.one(
      `UPDATE food_donations 
       SET status = 'delivered', delivery_status = 'completed', delivered_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING *`,
      [req.params.donationId]
    );

    res.json(donation);
  } catch (error) {
    console.error('Deliver error:', error);
    res.status(500).json({ error: 'Failed to mark as delivered' });
  }
});

export default router;
