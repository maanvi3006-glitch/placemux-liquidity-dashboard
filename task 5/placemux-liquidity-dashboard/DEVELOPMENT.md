# Development Quick Start

## Prerequisites
- Node.js 18+
- npm or yarn
- Git

## Installation

### Option 1: Install All Dependencies at Once
```bash
npm run install-all
```

### Option 2: Install Separately
```bash
# Backend
cd backend
npm install

# Frontend (from project root)
cd frontend
npm install
```

## Running the Application

### Development Mode (Both Frontend & Backend)
```bash
npm run dev
```

This will start:
- Backend API: http://localhost:5000
- Frontend: http://localhost:5173

### Backend Only
```bash
cd backend
npm run dev
```

### Frontend Only
```bash
cd frontend
npm run dev
```

## Database Setup

### Initialize Database
```bash
npm run db-setup
```

### Seed Sample Data
```bash
npm run db-seed
```

### Reset Database (Setup + Seed)
```bash
npm run db-reset
```

## Building for Production

### Build All
```bash
npm run build
```

### Build Frontend Only
```bash
cd frontend
npm run build
```

### Build Backend Only
```bash
cd backend
npm run build
```

## Testing

### Run All Tests
```bash
npm run test
```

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

## Code Quality

### Linting
```bash
npm run lint
```

### Code Formatting
```bash
npm run format
```

## Troubleshooting

### Port Already in Use
Windows:
```powershell
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

Mac/Linux:
```bash
lsof -i :5000
kill -9 <PID>
```

### Node Modules Issues
```bash
# Clean installation
rm -rf node_modules
npm install
```

### Database Connection Error
1. Check if MongoDB/MySQL is running
2. Verify connection string in .env files
3. Check database name matches

## Environment Variables

### Frontend (.env)
Located in `frontend/.env`

### Backend (.env)
Located in `backend/.env`

See `.env.example` files in respective directories for all available options.

## Documentation

- [API Documentation](docs/API_Documentation.md)
- [Architecture](docs/Architecture.md)
- [Deployment](docs/Deployment.md)

## Support

For issues, check the relevant documentation or contact support@placemux.com
