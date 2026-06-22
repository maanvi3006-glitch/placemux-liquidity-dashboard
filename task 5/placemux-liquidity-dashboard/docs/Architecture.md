# PlaceMux Liquidity Dashboard - Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     Client Layer (React)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │  Dashboard   │  │   Company    │  │  Analytics   │           │
│  │    Page      │  │    Portal    │  │     Page     │           │
│  └──────────────┘  └──────────────┘  └──────────────┘           │
└─────────────────────────────────────────────────────────────────┘
                            ↓ (HTTP/REST)
┌─────────────────────────────────────────────────────────────────┐
│                    API Layer (Express.js)                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │ Dashboard    │  │  Company     │  │ Analytics    │           │
│  │ Routes       │  │  Routes      │  │ Routes       │           │
│  └──────────────┘  └──────────────┘  └──────────────┘           │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                  Business Logic Layer                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │ Controllers  │  │  Services    │  │  Middleware  │           │
│  └──────────────┘  └──────────────┘  └──────────────┘           │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                    Data Layer                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │  MongoDB     │  │    MySQL     │  │   Redis      │           │
│  │  Database    │  │  Database    │  │   Cache      │           │
│  └──────────────┘  └──────────────┘  └──────────────┘           │
└─────────────────────────────────────────────────────────────────┘
```

## Frontend Architecture

### Component Structure
- **Pages**: Dashboard, CompanyPortal, Analytics
- **Components**: Reusable UI components (Card, Chart, Heatmap, FilterPanel)
- **Services**: API communication and business logic
- **Hooks**: Custom React hooks for data fetching
- **Utils**: Helper functions and utilities

### State Management
- React hooks (useState, useEffect)
- Custom hooks for data fetching (useDashboard)
- Context API for global state (if needed)

## Backend Architecture

### Layers

#### API Layer
- Express.js server
- RESTful route handlers
- Request validation and error handling

#### Business Logic Layer
- Controllers: Handle incoming requests
- Services: Core business logic
- Models: Data structures and schemas

#### Data Layer
- Database connections
- ORM/Query builders
- Data repositories

### Services

#### LiquidityService
Calculates liquidity metrics and market health scores.

#### ThresholdService
Manages liquidity thresholds and alert levels.

#### MarketService
Fetches and processes market data and trends.

## Database Schema

### Core Tables
- **companies**: Company information and metrics
- **jobs**: Job listings with status tracking
- **candidates**: Job candidate profiles
- **job_applications**: Application tracking
- **metrics**: Time-series liquidity metrics
- **market_segments**: Segment performance data

## API Flow

```
Client Request
    ↓
Route Handler (Express.js)
    ↓
Authentication Middleware
    ↓
Controller (Request parsing)
    ↓
Service (Business logic)
    ↓
Database Query
    ↓
Response Formatting
    ↓
Client Response
```

## Key Features

### Real-time Metrics
- Live liquidity calculations
- Instant status updates
- Market trend analysis

### Data Analytics
- Segment performance tracking
- Trend analysis
- Growth metrics

### Company Management
- Job listing management
- Candidate tracking
- Application workflows

## Scalability Considerations

### Horizontal Scaling
- Load balancer for multiple API instances
- Database replication and sharding
- Redis cache for frequently accessed data

### Performance Optimization
- API response caching
- Database indexing
- Lazy loading of components
- Pagination for large datasets

## Security

### Authentication & Authorization
- JWT token-based authentication
- Role-based access control (RBAC)
- Secure password hashing

### Data Protection
- HTTPS/TLS encryption
- SQL injection prevention
- XSS protection
- CSRF tokens

## Deployment

### Frontend
- Build: `npm run build`
- Deploy to CDN or static hosting
- Environment variables for API endpoints

### Backend
- Node.js environment
- Process manager (PM2)
- Environment configuration (.env)
- Database migrations

### Infrastructure
- Docker containers
- Kubernetes orchestration (optional)
- CI/CD pipelines
- Monitoring and logging
