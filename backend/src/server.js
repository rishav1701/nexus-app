import express from 'express';
import cors from 'express-cors';
import 'dotenv/config';
import { initializeDatabase, db } from './config/database.js';
import authRoutes from './routes/auth.js';
import volunteerRoutes from './routes/volunteers.js';
import ngoRoutes from './routes/ngos.js';
import taskRoutes from './routes/tasks.js';
import matchingRoutes from './routes/matching.js';
import heatmapRoutes from './routes/heatmap.js';
import disasterRoutes from './routes/disasters.js';
import foodRoutes from './routes/food.js';
import eventsRoutes from './routes/events.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/volunteers', volunteerRoutes);
app.use('/api/ngos', ngoRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/matching', matchingRoutes);
app.use('/api/heatmap', heatmapRoutes);
app.use('/api/disasters', disasterRoutes);
app.use('/api/food', foodRoutes);
app.use('/api/events', eventsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({ 
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Start server
async function start() {
  try {
    // Initialize database
    await initializeDatabase();
    
    // Test database connection
    await db.one('SELECT NOW() as now');
    console.log('✓ Database connection successful');
    
    app.listen(PORT, () => {
      console.log(`✓ NEXUS Backend running on http://localhost:${PORT}`);
      console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

start();

export default app;
