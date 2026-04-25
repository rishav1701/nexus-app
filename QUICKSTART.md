# NEXUS Quick Start Guide

## 🎯 5-Minute Setup

### 1. Clone & Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend && npm install && cd ..
```

### 2. Setup Database

```bash
# Option A: Using Docker (Recommended)
docker-compose up

# Option B: Manual PostgreSQL setup
createdb nexus_db
# Update backend/.env with your database credentials
```

### 3. Start Development Servers

```bash
# Terminal 1: Backend (port 5000)
cd backend
npm run dev

# Terminal 2: Frontend (port 3000)
npm run dev
```

Visit: http://localhost:3000

### 4. Demo Login

Email: `demo@nexus.com`
Password: `demo123`

## 📁 Key Directories

```
src/
  ├── components/        # UI components (RoleSelector, Navbar, etc.)
  ├── pages/            # Full pages (Login, Dashboard, etc.)
  ├── modules/          # Feature modules
  │   ├── volunteer/    # Volunteer feature
  │   ├── ngo/         # NGO feature
  │   ├── government/   # Government feature
  │   └── ...
  ├── stores/           # Zustand state management
  ├── hooks/            # Custom React hooks (useAPI)
  ├── services/         # API services
  └── utils/            # Utilities & constants

backend/src/
  ├── routes/           # API routes
  ├── controllers/      # Route handlers (to be implemented)
  ├── models/           # Data models (to be implemented)
  ├── middleware/       # Auth, validation middleware
  ├── services/         # Business logic (to be implemented)
  ├── ai/              # AI/ML features
  ├── config/          # Configuration
  └── server.js        # Express app entry point
```

## 🚀 First Steps

### 1. Create a New Feature Module

```bash
mkdir -p src/modules/new-feature
```

Create `src/modules/new-feature/index.jsx`:
```jsx
export const NewFeaturePage = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">New Feature</h1>
    </div>
  );
};
```

### 2. Add New API Route

Create `backend/src/routes/newfeature.js`:
```js
import express from 'express';
import { db } from '../config/database.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// GET endpoint
router.get('/', authMiddleware, async (req, res) => {
  try {
    // Your logic here
    res.json({ data: [] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
```

Add to `backend/src/server.js`:
```js
import newfeatureRoutes from './routes/newfeature.js';
app.use('/api/newfeature', newfeatureRoutes);
```

### 3. Connect Frontend to API

```jsx
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export const MyComponent = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['mydata'],
    queryFn: () => axios.get('/api/newfeature'),
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return <div>{/* Display data */}</div>;
};
```

## 🔧 Common Tasks

### Adding a New User Role

1. **Update constants** (`src/utils/constants.js`):
```js
export const ROLE_CONFIGS = {
  // ... existing roles
  newrole: {
    label: 'New Role',
    color: '#0891B2',
    icon: '🎯',
    modules: [
      { id: 'dashboard', label: 'Dashboard', icon: '📊' },
      // Add modules
    ],
  },
};
```

2. **Create dashboard** (`src/modules/newrole/NewRoleDashboard.jsx`):
```jsx
export const NewRoleDashboard = () => {
  return <div>Dashboard for New Role</div>;
};
```

3. **Update DashboardPage** (`src/pages/DashboardPage.jsx`):
```jsx
import { NewRoleDashboard } from '../modules/newrole/NewRoleDashboard';

const dashboards = {
  // ... existing
  newrole: <NewRoleDashboard />,
};
```

### Creating Database Tables

Run SQL in PostgreSQL:
```sql
CREATE TABLE IF NOT EXISTS my_table (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_my_table_name ON my_table(name);
```

Or update `backend/src/config/database.js` in the `initializeDatabase()` function.

### Adding Authentication to Route

```js
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';

// Any authenticated user
router.get('/protected', authMiddleware, (req, res) => {
  console.log(req.user.userId); // Current user ID
  res.json({ user: req.user });
});

// Only for specific roles
router.post('/admin-only', 
  authMiddleware, 
  roleMiddleware(['government', 'ngo']), 
  (req, res) => {
    res.json({ message: 'Admin action' });
  }
);
```

## 📊 Testing

### Manual Testing

1. **Test Volunteer Registration**:
   - Go to `/register`
   - Select "Volunteer" role
   - Fill form and submit
   - Should create user and redirect to dashboard

2. **Test API Endpoints**:
```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "demo@nexus.com", "password": "demo123"}'

# Get current user
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Debug Tips

- **Browser DevTools**: Network tab to inspect API calls
- **Terminal**: `console.log()` in backend routes
- **React DevTools**: Inspect component state and props
- **Database**: Use `pgAdmin` or `psql` to query directly

## 🆘 Troubleshooting

### "Cannot find module" errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Database connection fails
```bash
# Check PostgreSQL is running
psql -U postgres -d nexus_db

# Check .env file has correct credentials
cat backend/.env
```

### Frontend won't load
```bash
# Check frontend server is running
lsof -i :3000

# Check API proxy is configured in vite.config.js
```

### CORS errors
The vite config proxy should handle this. If still getting errors:
1. Check backend is running on port 5000
2. Check browser console for actual error
3. Update CORS headers in backend/src/server.js

## 📚 Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [Zustand](https://github.com/pmndrs/zustand)
- [TanStack Query](https://tanstack.com/query/latest)

## 💡 Best Practices

1. **Component Organization**: Keep components small and reusable
2. **State Management**: Use Zustand for global state, local useState for component state
3. **API Calls**: Always use TanStack Query for server state
4. **Error Handling**: Always wrap API calls in try-catch
5. **Naming**: Use clear, descriptive names for files and functions
6. **Comments**: Add comments for complex logic
7. **Git**: Commit frequently with clear messages

## 🚢 Deployment

For production deployment, see [DEPLOYMENT.md](./DEPLOYMENT.md)

---

Happy coding! 🎉
