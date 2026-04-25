import express from 'express';
import { db } from '../config/database.js';
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Register NGO
router.post('/register', authMiddleware, roleMiddleware(['ngo']), async (req, res) => {
  try {
    const { organizationName, registrationNumber, sector, operationalAreas, website } = req.body;

    const ngo = await db.one(
      `INSERT INTO ngos (user_id, organization_name, registration_number, sector, operational_areas, website)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [req.user.userId, organizationName, registrationNumber, sector, operationalAreas, website]
    );

    res.status(201).json(ngo);
  } catch (error) {
    console.error('NGO registration error:', error);
    res.status(500).json({ error: 'Failed to register NGO' });
  }
});

// Get NGO profile
router.get('/:ngoId', async (req, res) => {
  try {
    const ngo = await db.oneOrNone(
      `SELECT n.*, u.email, u.first_name, u.last_name, u.phone 
       FROM ngos n 
       JOIN users u ON n.user_id = u.id 
       WHERE n.id = $1`,
      [req.params.ngoId]
    );

    if (!ngo) {
      return res.status(404).json({ error: 'NGO not found' });
    }

    res.json(ngo);
  } catch (error) {
    console.error('Get NGO error:', error);
    res.status(500).json({ error: 'Failed to fetch NGO' });
  }
});

// Get NGO tasks
router.get('/:ngoId/tasks', async (req, res) => {
  try {
    const tasks = await db.any(
      `SELECT * FROM tasks WHERE ngo_id = $1 ORDER BY created_at DESC LIMIT 100`,
      [req.params.ngoId]
    );

    res.json(tasks);
  } catch (error) {
    console.error('Get NGO tasks error:', error);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// Get NGO dashboard stats
router.get('/:ngoId/dashboard', async (req, res) => {
  try {
    const stats = await db.one(
      `SELECT 
        total_volunteers,
        total_beneficiaries,
        monthly_events,
        collaboration_score
       FROM ngos WHERE id = $1`,
      [req.params.ngoId]
    );

    const taskStats = await db.one(
      `SELECT 
        COUNT(*) as total_tasks,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_tasks,
        SUM(required_volunteers) as total_volunteers_needed
       FROM tasks WHERE ngo_id = $1`,
      [req.params.ngoId]
    );

    res.json({ ...stats, ...taskStats });
  } catch (error) {
    console.error('Get dashboard error:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard' });
  }
});

export default router;
