# PlaceMux Liquidity Dashboard - Deployment Guide

## Prerequisites

- Node.js 18+ and npm
- MongoDB or MySQL database
- Redis (optional, for caching)
- Docker (optional)

## Environment Setup

### Frontend Environment Variables

Create `.env` file in `frontend/` directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=PlaceMux Liquidity Dashboard
```

### Backend Environment Variables

Create `.env` file in `backend/` directory:

```env
PORT=5000
NODE_ENV=development
LOG_LEVEL=debug

# Database Configuration
DB_HOST=localhost
DB_PORT=27017
DB_NAME=placemux_dashboard
MONGODB_URI=mongodb://localhost:27017/placemux_dashboard

# Authentication
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:3000

# Redis (optional)
REDIS_URL=redis://localhost:6379

# API Configuration
API_TIMEOUT=30000
MAX_REQUESTS_PER_HOUR=1000
```

## Installation

### Frontend Setup

```bash
cd frontend
npm install
npm run build
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

## Running the Application

### Development Mode

#### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

#### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

Access frontend at: `http://localhost:5173`
Access backend at: `http://localhost:5000`

### Production Mode

#### Build Frontend
```bash
cd frontend
npm run build
```

#### Run Backend
```bash
cd backend
npm start
```

## Docker Deployment

### Build Docker Images

```bash
# Frontend
docker build -t placemux-frontend:latest ./frontend

# Backend
docker build -t placemux-backend:latest ./backend
```

### Run with Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    environment:
      - VITE_API_URL=http://localhost:5000/api

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/placemux_dashboard
      - REDIS_URL=redis://redis:6379
    depends_on:
      - mongo
      - redis

  mongo:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

  redis:
    image: redis:latest
    ports:
      - "6379:6379"

volumes:
  mongo_data:
```

Run:
```bash
docker-compose up
```

## Database Setup

### MySQL Setup

```bash
# Create database
mysql -u root -p < database/schema.sql
mysql -u root -p placemux_dashboard < database/seed.sql
```

### MongoDB Setup

```bash
# MongoDB will create the database automatically
# Run seed script if using MongoDB
node scripts/seed-mongodb.js
```

## Testing

### Frontend Tests
```bash
cd frontend
npm run test
```

### Backend Tests
```bash
cd backend
npm run test
```

## Performance Optimization

### Frontend
1. Build optimization: `npm run build` creates optimized bundle
2. Enable gzip compression
3. Use CDN for static assets
4. Implement lazy loading for images

### Backend
1. Enable query result caching with Redis
2. Use database indexing
3. Implement rate limiting
4. Use connection pooling

## Monitoring

### Logs

Backend logs are written to console and can be redirected to log files:

```bash
npm start > logs/app.log 2>&1
```

### Health Check

```bash
curl http://localhost:5000/health
```

Response:
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v2
      - run: npm run build
      - run: npm start
```

## Troubleshooting

### Port Already in Use
```bash
# Find process using port
lsof -i :5000

# Kill process
kill -9 <PID>
```

### Database Connection Issues
1. Check MongoDB/MySQL is running
2. Verify connection strings in .env
3. Check firewall settings

### CORS Errors
1. Verify CORS_ORIGIN in backend .env
2. Check frontend API URL configuration

## Backup & Recovery

### Database Backup

```bash
# MongoDB
mongodump --uri="mongodb://localhost:27017/placemux_dashboard" --out=./backup

# MySQL
mysqldump -u root -p placemux_dashboard > backup.sql
```

### Restore

```bash
# MongoDB
mongorestore --uri="mongodb://localhost:27017" ./backup

# MySQL
mysql -u root -p placemux_dashboard < backup.sql
```

## Maintenance

### Regular Tasks
- Monitor system resources
- Check logs for errors
- Update dependencies: `npm update`
- Rotate backups
- Review security patches

### Update Strategy
1. Test updates in development
2. Schedule maintenance window
3. Backup production database
4. Deploy updates
5. Monitor for issues
