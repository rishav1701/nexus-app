import express from 'express';
import { db } from '../config/database.js';
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Create task
router.post('/', authMiddleware, roleMiddleware(['ngo']), async (req, res) => {
  try {
    const { title, description, category, skills, volunteers, priority, deadline, location } = req.body;

    // Get NGO ID for this user
    const ngo = await db.one('SELECT id FROM ngos WHERE user_id = $1', [req.user.userId]);

    const task = await db.one(
      `INSERT INTO tasks (ngo_id, title, description, category, required_skills, required_volunteers, 
        priority, deadline, location_latitude, location_longitude)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [ngo.id, title, description, category, skills, volunteers, priority, deadline, location?.lat, location?.lng]
    );

    res.status(201).json(task);
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// Get task
router.get('/:taskId', async (req, res) => {
  try {
    const task = await db.oneOrNone(
      `SELECT t.*, n.organization_name 
       FROM tasks t 
       JOIN ngos n ON t.ngo_id = n.id 
       WHERE t.id = $1`,
      [req.params.taskId]
    );

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({ error: 'Failed to fetch task' });
  }
});

// Get task volunteers
router.get('/:taskId/volunteers', async (req, res) => {
  try {
    const volunteers = await db.any(
      `SELECT vm.*, v.id, v.reliability_score, u.first_name, u.last_name, u.email
       FROM volunteer_matches vm
       JOIN volunteers v ON vm.volunteer_id = v.id
       JOIN users u ON v.user_id = u.id
       WHERE vm.task_id = $1
       ORDER BY vm.match_score DESC`,
      [req.params.taskId]
    );

    res.json(volunteers);
  } catch (error) {
    console.error('Get task volunteers error:', error);
    res.status(500).json({ error: 'Failed to fetch volunteers' });
  }
});

// Update task status
router.put('/:taskId', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    const task = await db.one(
      `UPDATE tasks SET status = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *`,
      [req.params.taskId, status]
    );

    res.json(task);
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ error: 'Failed to update task' });
  }
});

export default router;
