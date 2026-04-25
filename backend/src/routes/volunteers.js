import express from 'express';
import { db } from '../config/database.js';
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Register as volunteer
router.post('/register', authMiddleware, roleMiddleware(['volunteer']), async (req, res) => {
  try {
    const { skills, certifications, languages, interests, sectors, weeklyHours, location, serviceRadius, assets } = req.body;

    const volunteer = await db.one(
      `INSERT INTO volunteers (user_id, verified_skills, certifications, languages, volunteering_interests, 
        preferred_sectors, weekly_availability_hours, location_latitude, location_longitude, service_radius_km, physical_assets)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [req.user.userId, skills, languages, certifications, interests, sectors, weeklyHours, 
       location?.lat, location?.lng, serviceRadius, assets]
    );

    res.status(201).json(volunteer);
  } catch (error) {
    console.error('Volunteer registration error:', error);
    res.status(500).json({ error: 'Failed to register as volunteer' });
  }
});

// Get volunteer profile
router.get('/:volunteerId', async (req, res) => {
  try {
    const volunteer = await db.oneOrNone(
      `SELECT v.*, u.email, u.first_name, u.last_name, u.phone 
       FROM volunteers v 
       JOIN users u ON v.user_id = u.id 
       WHERE v.id = $1`,
      [req.params.volunteerId]
    );

    if (!volunteer) {
      return res.status(404).json({ error: 'Volunteer not found' });
    }

    res.json(volunteer);
  } catch (error) {
    console.error('Get volunteer error:', error);
    res.status(500).json({ error: 'Failed to fetch volunteer' });
  }
});

// Update volunteer profile
router.put('/:volunteerId', authMiddleware, async (req, res) => {
  try {
    const { skills, weeklyHours, availability, location } = req.body;

    const volunteer = await db.one(
      `UPDATE volunteers 
       SET verified_skills = COALESCE($2, verified_skills),
           weekly_availability_hours = COALESCE($3, weekly_availability_hours),
           emergency_availability = COALESCE($4, emergency_availability),
           location_latitude = COALESCE($5, location_latitude),
           location_longitude = COALESCE($6, location_longitude),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING *`,
      [req.params.volunteerId, skills, weeklyHours, availability, location?.lat, location?.lng]
    );

    res.json(volunteer);
  } catch (error) {
    console.error('Update volunteer error:', error);
    res.status(500).json({ error: 'Failed to update volunteer' });
  }
});

// Get volunteer matches/tasks
router.get('/:volunteerId/matches', async (req, res) => {
  try {
    const matches = await db.any(
      `SELECT vm.*, t.title, t.description, t.category, t.priority, t.deadline,
              n.organization_name
       FROM volunteer_matches vm
       JOIN tasks t ON vm.task_id = t.id
       JOIN ngos n ON t.ngo_id = n.id
       WHERE vm.volunteer_id = $1
       ORDER BY vm.created_at DESC
       LIMIT 50`,
      [req.params.volunteerId]
    );

    res.json(matches);
  } catch (error) {
    console.error('Get matches error:', error);
    res.status(500).json({ error: 'Failed to fetch matches' });
  }
});

// Get volunteer impact score
router.get('/:volunteerId/impact', async (req, res) => {
  try {
    const impact = await db.one(
      `SELECT 
        total_hours_volunteered,
        tasks_completed,
        impact_points,
        reliability_score,
        trust_score,
        badges
       FROM volunteers WHERE id = $1`,
      [req.params.volunteerId]
    );

    res.json(impact);
  } catch (error) {
    console.error('Get impact error:', error);
    res.status(500).json({ error: 'Failed to fetch impact score' });
  }
});

export default router;
