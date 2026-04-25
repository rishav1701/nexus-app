import express from 'express';
import { db } from '../config/database.js';

const router = express.Router();

// AI Volunteer Matching Engine
router.post('/suggest', async (req, res) => {
  try {
    const { taskId } = req.body;

    const task = await db.one('SELECT * FROM tasks WHERE id = $1', [taskId]);
    
    // Get volunteers with relevant skills within service radius
    const volunteers = await db.any(
      `SELECT v.*, u.first_name, u.last_name,
              ST_Distance(
                ST_MakePoint(v.location_longitude, v.location_latitude)::geography,
                ST_MakePoint($2, $3)::geography
              ) / 1000 as distance_km
       FROM volunteers v
       JOIN users u ON v.user_id = u.id
       WHERE (v.verified_skills && $4 OR $4 = '{}')
       AND v.emergency_availability = true
       AND v.service_radius_km >= ST_Distance(ST_MakePoint(v.location_longitude, v.location_latitude)::geography, 
                                             ST_MakePoint($2, $3)::geography) / 1000
       ORDER BY v.reliability_score DESC, v.trust_score DESC
       LIMIT 20`,
      [taskId, task.location_longitude, task.location_latitude, task.required_skills]
    );

    // Calculate match scores and create suggestions
    const matches = await Promise.all(volunteers.map(async (vol) => {
      const matchScore = calculateMatchScore(vol, task);
      
      await db.none(
        `INSERT INTO volunteer_matches (volunteer_id, task_id, match_score, status)
         VALUES ($1, $2, $3, 'suggested')
         ON CONFLICT DO NOTHING`,
        [vol.id, taskId, matchScore]
      );

      return { ...vol, matchScore };
    }));

    res.json({ taskId, matches: matches.slice(0, 10) });
  } catch (error) {
    console.error('Matching error:', error);
    res.status(500).json({ error: 'Matching failed' });
  }
});

// Calculate match score (0-1)
function calculateMatchScore(volunteer, task) {
  let score = 0;

  // Skill match (40%)
  const skillOverlap = volunteer.verified_skills?.filter(s => task.required_skills?.includes(s)).length || 0;
  const skillScore = task.required_skills?.length > 0 ? skillOverlap / task.required_skills.length : 0.5;
  score += skillScore * 0.4;

  // Reliability score (30%)
  score += (volunteer.reliability_score / 5) * 0.3;

  // Trust score (20%)
  score += (volunteer.trust_score / 5) * 0.2;

  // Availability (10%)
  score += volunteer.weekly_availability_hours > 5 ? 0.1 : 0.05;

  return Math.min(score, 1);
}

// Get match for volunteer
router.get('/:volunteerId/suggested-tasks', async (req, res) => {
  try {
    const matches = await db.any(
      `SELECT t.*, vm.match_score, n.organization_name
       FROM volunteer_matches vm
       JOIN tasks t ON vm.task_id = t.id
       JOIN ngos n ON t.ngo_id = n.id
       WHERE vm.volunteer_id = $1 AND vm.status = 'suggested'
       ORDER BY vm.match_score DESC`,
      [req.params.volunteerId]
    );

    res.json(matches);
  } catch (error) {
    console.error('Get suggestions error:', error);
    res.status(500).json({ error: 'Failed to fetch suggestions' });
  }
});

export default router;
