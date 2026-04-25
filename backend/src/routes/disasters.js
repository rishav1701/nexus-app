import express from 'express';
import { db } from '../config/database.js';
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Create disaster alert
router.post('/', authMiddleware, roleMiddleware(['ngo', 'government']), async (req, res) => {
  try {
    const { type, location, severity, volunteersNeeded, description } = req.body;

    const disaster = await db.one(
      `INSERT INTO disasters (type, location_latitude, location_longitude, location_address, severity, volunteers_needed, description)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [type, location.lat, location.lng, location.address, severity, volunteersNeeded, description]
    );

    // Trigger emergency volunteer mobilization
    await mobilizeVolunteers(disaster);

    res.status(201).json(disaster);
  } catch (error) {
    console.error('Create disaster error:', error);
    res.status(500).json({ error: 'Failed to create disaster alert' });
  }
});

// Get active disasters
router.get('/active', async (req, res) => {
  try {
    const disasters = await db.any(
      `SELECT * FROM disasters WHERE status = 'active' ORDER BY created_at DESC`
    );

    res.json(disasters);
  } catch (error) {
    console.error('Get disasters error:', error);
    res.status(500).json({ error: 'Failed to fetch disasters' });
  }
});

// Get disaster details
router.get('/:disasterId', async (req, res) => {
  try {
    const disaster = await db.oneOrNone(
      `SELECT * FROM disasters WHERE id = $1`,
      [req.params.disasterId]
    );

    if (!disaster) {
      return res.status(404).json({ error: 'Disaster not found' });
    }

    // Get assigned volunteers
    const volunteers = await db.any(
      `SELECT v.id, v.reliability_score, u.first_name, u.last_name, u.phone, vm.status
       FROM volunteer_matches vm
       JOIN volunteers v ON vm.volunteer_id = v.id
       JOIN users u ON v.user_id = u.id
       WHERE vm.task_id = $1`,
      [disaster.id]
    );

    res.json({ ...disaster, assigned_volunteers: volunteers });
  } catch (error) {
    console.error('Get disaster error:', error);
    res.status(500).json({ error: 'Failed to fetch disaster' });
  }
});

// Mobilize volunteers for emergency
async function mobilizeVolunteers(disaster) {
  try {
    const nearbyVolunteers = await db.any(
      `SELECT v.id, v.user_id, u.email, u.phone
       FROM volunteers v
       JOIN users u ON v.user_id = u.id
       WHERE v.emergency_availability = true
       AND v.location_latitude IS NOT NULL
       AND ST_Distance(
            ST_MakePoint(v.location_longitude, v.location_latitude)::geography,
            ST_MakePoint($2, $3)::geography
          ) / 1000 <= COALESCE(v.service_radius_km, 50)
       LIMIT $4`,
      [disaster.id, disaster.location_longitude, disaster.location_latitude, disaster.volunteers_needed]
    );

    // Send push notifications, SMS, WhatsApp alerts
    for (const volunteer of nearbyVolunteers) {
      // TODO: Implement push notification service
      // TODO: Implement SMS service
      // TODO: Implement WhatsApp integration
      console.log(`Alert sent to volunteer: ${volunteer.email}`);
    }

    return nearbyVolunteers;
  } catch (error) {
    console.error('Mobilize volunteers error:', error);
  }
}

export default router;
