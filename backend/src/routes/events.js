import express from 'express';
import { db } from '../config/database.js';
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Create event
router.post('/', authMiddleware, roleMiddleware(['ngo']), async (req, res) => {
  try {
    const { title, description, eventType, startDate, endDate, location, volunteersNeeded, budget } = req.body;

    const ngo = await db.one('SELECT id FROM ngos WHERE user_id = $1', [req.user.userId]);

    const event = await db.one(
      `INSERT INTO events (ngo_id, title, description, event_type, start_date, end_date, 
        location_address, location_latitude, location_longitude, required_volunteers, budget)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [ngo.id, title, description, eventType, startDate, endDate, location.address, location.lat, location.lng, volunteersNeeded, budget]
    );

    res.status(201).json(event);
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ error: 'Failed to create event' });
  }
});

// Get events
router.get('/', async (req, res) => {
  try {
    const { status, eventType } = req.query;

    let query = 'SELECT e.*, n.organization_name FROM events e JOIN ngos n ON e.ngo_id = n.id WHERE 1=1';
    const params = [];

    if (status) {
      params.push(status);
      query += ` AND e.status = $${params.length}`;
    }

    if (eventType) {
      params.push(eventType);
      query += ` AND e.event_type = $${params.length}`;
    }

    query += ' ORDER BY e.start_date ASC LIMIT 100';

    const events = await db.any(query, params);

    res.json(events);
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// Get event details
router.get('/:eventId', async (req, res) => {
  try {
    const event = await db.oneOrNone(
      `SELECT e.*, n.organization_name FROM events e JOIN ngos n ON e.ngo_id = n.id WHERE e.id = $1`,
      [req.params.eventId]
    );

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.json(event);
  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({ error: 'Failed to fetch event' });
  }
});

// Register volunteer for event
router.post('/:eventId/register', authMiddleware, roleMiddleware(['volunteer']), async (req, res) => {
  try {
    const volunteer = await db.one('SELECT id FROM volunteers WHERE user_id = $1', [req.user.userId]);

    // Check if already registered
    const existing = await db.oneOrNone(
      'SELECT id FROM volunteer_matches WHERE volunteer_id = $1 AND task_id = $2',
      [volunteer.id, req.params.eventId]
    );

    if (existing) {
      return res.status(409).json({ error: 'Already registered for this event' });
    }

    const registration = await db.one(
      `INSERT INTO volunteer_matches (volunteer_id, task_id, status)
       VALUES ($1, $2, 'accepted')
       RETURNING *`,
      [volunteer.id, req.params.eventId]
    );

    // Increment event registered volunteers count
    await db.none(
      `UPDATE events SET registered_volunteers = registered_volunteers + 1 WHERE id = $1`,
      [req.params.eventId]
    );

    res.status(201).json(registration);
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Failed to register for event' });
  }
});

export default router;
