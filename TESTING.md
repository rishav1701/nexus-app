# NEXUS Demo Credentials & Testing Guide

## 🔐 Demo Accounts

### Testing Login
```
Email: demo@nexus.com
Password: demo123
```

This account will be created automatically via a seed script.

### Role-Specific Demo Accounts (To be created)

```
Volunteer:
  Email: volunteer@nexus.com
  Password: demo123

NGO Admin:
  Email: ngo@nexus.com
  Password: demo123

Government Official:
  Email: government@nexus.com
  Password: demo123

Donor:
  Email: donor@nexus.com
  Password: demo123

Citizen:
  Email: citizen@nexus.com
  Password: demo123

Emergency Responder:
  Email: responder@nexus.com
  Password: demo123
```

## 🧪 API Testing

### Using cURL

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@nexus.com",
    "password": "demo123"
  }'

# Response:
# {
#   "user": {
#     "id": "uuid",
#     "email": "demo@nexus.com",
#     "role": "volunteer",
#     "firstName": "Demo",
#     "lastName": "User"
#   },
#   "token": "eyJhbGc..."
# }
```

#### Get Current User
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Register as Volunteer
```bash
curl -X POST http://localhost:5000/api/volunteers/register \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "skills": ["Medical", "First Aid"],
    "languages": ["English", "Hindi"],
    "interests": ["Medical", "Disaster Relief"],
    "sectors": ["Medical Camp"],
    "weeklyHours": 10,
    "location": { "lat": 19.0760, "lng": 72.8777 },
    "serviceRadius": 15
  }'
```

#### Get Volunteer Profile
```bash
curl -X GET http://localhost:5000/api/volunteers/VOLUNTEER_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Create Task (as NGO)
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Medical Camp - District Hospital",
    "description": "Medical assistance needed at district hospital",
    "category": "Medical Camp",
    "skills": ["Medical", "First Aid"],
    "volunteers": 10,
    "priority": "high",
    "deadline": "2024-05-01T00:00:00Z",
    "location": { "lat": 19.0760, "lng": 72.8777 }
  }'
```

#### Suggest Volunteers for Task
```bash
curl -X POST http://localhost:5000/api/matching/suggest \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "taskId": "TASK_ID"
  }'
```

#### Create Disaster Alert (Government)
```bash
curl -X POST http://localhost:5000/api/disasters \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "Flood",
    "location": {
      "lat": 19.0760,
      "lng": 72.8777,
      "address": "Area A, District"
    },
    "severity": "Critical",
    "volunteersNeeded": 50,
    "description": "Flash flood affecting Area A"
  }'
```

#### List Food Donations
```bash
curl -X GET "http://localhost:5000/api/food?status=available" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Create Event (as NGO)
```bash
curl -X POST http://localhost:5000/api/events \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Blood Donation Drive",
    "description": "Mega blood donation campaign",
    "eventType": "Medical",
    "startDate": "2024-05-15T09:00:00Z",
    "endDate": "2024-05-15T18:00:00Z",
    "location": {
      "address": "Community Center",
      "lat": 19.0760,
      "lng": 72.8777
    },
    "volunteersNeeded": 50,
    "budget": 50000
  }'
```

## 🧩 Using Postman

1. Import collection from `NEXUS-API.postman_collection.json` (to be created)
2. Set environment variables:
   - `base_url`: `http://localhost:5000`
   - `token`: (Set after login)
   - `volunteer_id`: (Set after creating volunteer)
   - `task_id`: (Set after creating task)

## 📊 Database Testing

### Connect to PostgreSQL

```bash
# Using psql
psql -h localhost -U postgres -d nexus_db

# Common queries:
SELECT * FROM users;
SELECT * FROM volunteers;
SELECT * FROM tasks;
SELECT * FROM volunteer_matches;
SELECT * FROM disasters;
```

### Sample Data Insertion

```sql
-- Create test volunteer
INSERT INTO users (email, password_hash, first_name, last_name, role)
VALUES ('test@nexus.com', '$2a$10...', 'Test', 'User', 'volunteer');

-- Check the user
SELECT * FROM users WHERE email = 'test@nexus.com';
```

## 🚀 Frontend Testing

### Test Workflow

1. **Register as new user**
   - Go to http://localhost:3000
   - Click "Sign up"
   - Select "Volunteer" role
   - Fill form and submit
   - Should be redirected to dashboard

2. **View Dashboard**
   - Dashboard shows role-specific content
   - Check stats cards load
   - Try navigation sidebar

3. **View Profile**
   - Click profile in navbar
   - (Feature coming soon)

4. **Test Protected Routes**
   - Try accessing `/dashboard` without login → redirects to `/login`
   - Try accessing `/profile` → only accessible when logged in

## 🔍 Browser DevTools Testing

### Check Network Requests
1. Open DevTools (F12)
2. Go to Network tab
3. Register or login
4. Inspect API calls:
   - Should see POST to `/api/auth/register` or `/api/auth/login`
   - Response should include `user` and `token`
   - Token should be stored in localStorage under `nexus-auth-store`

### Check Console
1. Open DevTools Console
2. Check for errors (should be none)
3. Check network requests are successful (200 status)

## 📈 Performance Testing

### Load Testing (to implement)
```bash
# Using Apache Bench
ab -n 1000 -c 10 http://localhost:5000/api/health

# Using wrk
wrk -t4 -c100 -d30s http://localhost:5000/api/health
```

### Database Query Performance
```bash
# In psql, check slow queries
EXPLAIN ANALYZE SELECT * FROM volunteers WHERE verified_skills && '{"Medical"}';
```

## 🐛 Debugging Tips

### Backend
```js
// Add logs to routes
console.log('Incoming request:', req.method, req.path, req.body);
console.log('User:', req.user);
console.log('Database result:', result);
```

### Frontend
```jsx
// Check auth state
console.log(useAuthStore.getState());

// Check API calls
// DevTools → Network tab shows all requests
```

### Database
```sql
-- Check audit logs
SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 10;

-- Check user creation
SELECT * FROM users ORDER BY created_at DESC LIMIT 5;
```

## ✅ Testing Checklist

- [ ] Backend server starts on port 5000
- [ ] Frontend app starts on port 3000
- [ ] Database connects successfully
- [ ] Login endpoint works
- [ ] Register endpoint works
- [ ] Auth token is generated and stored
- [ ] Protected routes require auth
- [ ] Role-based dashboards display correctly
- [ ] API endpoints return correct data
- [ ] Database queries complete successfully
- [ ] No console errors in browser
- [ ] No console errors in terminal

## 📝 Notes

- Default demo credentials: `demo@nexus.com` / `demo123`
- API endpoints are rate-limited (optional, to implement)
- All passwords are hashed with bcryptjs
- JWT tokens expire in 30 days (configurable)
- Database is automatically initialized on server start
- All endpoints require JWT token (except login/register)

## 🆘 Troubleshooting

**Backend won't start:**
- Check PostgreSQL is running
- Check database credentials in `.env`
- Check port 5000 is available

**Frontend won't connect to API:**
- Check backend is running on port 5000
- Check CORS is enabled
- Check `VITE_API_URL` environment variable

**Login fails:**
- Check email exists in database
- Check password is correct
- Check JWT secret is set in `.env`

**Database doesn't exist:**
- Run: `createdb nexus_db`
- Or update PostgreSQL credentials in `.env`

---

For more details, see [QUICKSTART.md](./QUICKSTART.md)
