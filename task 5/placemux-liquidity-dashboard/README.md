# PlaceMux Liquidity Dashboard

A real-time marketplace liquidity monitoring and analytics dashboard for the PlaceMux platform.

## Features

### Dashboard
- **Real-time Liquidity Metrics**: Monitor market liquidity, active positions, and fill rates
- **Market Overview**: View total companies, active listings, and market health
- **Trend Analysis**: Track liquidity and position trends over time
- **Market Heatmap**: Visualize market segment performance
- **Advanced Filtering**: Filter data by market, date range, and liquidity levels

### Company Portal
- **Company Management**: Manage company profiles and job listings
- **Job Supply Tracking**: Monitor open and filled positions
- **Performance Analytics**: Track company-specific metrics

### Analytics
- **Market Segments**: Analyze performance by industry segment
- **Historical Trends**: View liquidity and volume trends
- **Market Health Score**: Overall marketplace stability index
- **Growth Metrics**: Track week-over-week changes

## Tech Stack

### Frontend
- React 18 with Vite
- Recharts for data visualization
- React Router for navigation
- Axios for API communication
- CSS for styling

### Backend
- Node.js with Express.js
- RESTful API architecture
- MongoDB or MySQL for data storage
- JWT authentication
- CORS support

### Database
- MySQL for relational data
- MongoDB optional for scalability
- Redis for caching (optional)

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Installation

1. Clone the repository
```bash
git clone https://github.com/placemux/liquidity-dashboard.git
cd placemux-liquidity-dashboard
```

2. Install Frontend Dependencies
```bash
cd frontend
npm install
```

3. Install Backend Dependencies
```bash
cd backend
npm install
```

4. Configure Environment Variables
```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env with your configuration

# Frontend
cp frontend/.env.example frontend/.env
# Edit frontend/.env with your configuration
```

5. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

6. Access the Dashboard
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## Project Structure

```
placemux-liquidity-dashboard/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── hooks/           # Custom React hooks
│   │   ├── utils/           # Helper functions
│   │   └── App.js
│   └── package.json
├── backend/                  # Node.js backend server
│   ├── controllers/         # Request handlers
│   ├── routes/              # API routes
│   ├── services/            # Business logic
│   ├── models/              # Data models
│   ├── middleware/          # Express middleware
│   ├── config/              # Configuration files
│   ├── server.js
│   └── package.json
├── database/                # Database schemas and seeds
│   ├── schema.sql
│   ├── seed.sql
│   └── queries.sql
├── docs/                    # Documentation
│   ├── API_Documentation.md
│   ├── Architecture.md
│   └── Deployment.md
└── README.md
```

## API Endpoints

### Dashboard Endpoints
- `GET /api/dashboard/liquidity` - Get liquidity metrics
- `GET /api/dashboard/company-stats` - Get company statistics
- `GET /api/dashboard/heatmap` - Get market heatmap
- `GET /api/dashboard/trends` - Get trend data

### Company Endpoints
- `GET /api/company` - Get all companies
- `GET /api/company/:id` - Get company details
- `POST /api/company` - Create company
- `PUT /api/company/:id` - Update company
- `DELETE /api/company/:id` - Delete company
- `GET /api/company/:id/jobs` - Get company jobs

### Analytics Endpoints
- `GET /api/analytics/overview` - Get market overview
- `GET /api/analytics/segments` - Get segment performance
- `GET /api/analytics/trends` - Get liquidity trends
- `GET /api/analytics/statistics` - Get market statistics

## Configuration

### Environment Variables

**Backend (.env)**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/placemux_dashboard
JWT_SECRET=your_secret_key
```

**Frontend (.env)**
```env
VITE_API_URL=http://localhost:5000/api
```

## Development

### Code Style
- Use ES6+ syntax
- Follow consistent naming conventions
- Write meaningful comments
- Use proper error handling

### Testing
```bash
# Run frontend tests
cd frontend
npm run test

# Run backend tests
cd backend
npm run test
```

### Building for Production
```bash
# Frontend
cd frontend
npm run build

# Backend
cd backend
npm run build
```

## Deployment

See [Deployment Guide](docs/Deployment.md) for detailed deployment instructions.

### Quick Deploy with Docker
```bash
docker-compose up -d
```

## Documentation

- [API Documentation](docs/API_Documentation.md)
- [Architecture Guide](docs/Architecture.md)
- [Deployment Guide](docs/Deployment.md)

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

Proprietary - PlaceMux

## Support

For issues and questions, please contact support@placemux.com

## Changelog

### Version 1.0.0 (Initial Release)
- Dashboard with real-time metrics
- Company portal for management
- Analytics and insights
- Market heatmap visualization
- Trend analysis

---

**Last Updated**: January 2024
