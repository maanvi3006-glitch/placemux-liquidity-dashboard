# PlaceMux Liquidity Dashboard - API Documentation

## Overview
The PlaceMux Liquidity Dashboard API provides endpoints for accessing real-time marketplace liquidity metrics, company information, and analytics data.

## Base URL
```
http://localhost:5000/api
```

## Authentication
All endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Endpoints

### Dashboard Routes

#### Get Liquidity Metrics
**GET** `/dashboard/liquidity`

Query Parameters:
- `market` (optional): Filter by market segment
- `dateRange` (optional): Filter by date range (day, week, month)

Response:
```json
{
  "totalLiquidity": 76.5,
  "activePositions": 2847,
  "marketParticipants": 150,
  "avgFillRate": 68,
  "trends": {
    "liquidity": 5.2,
    "positions": 12,
    "participants": 8,
    "fillRate": -2.1
  }
}
```

#### Get Company Statistics
**GET** `/dashboard/company-stats`

Response:
```json
{
  "totalCompanies": 150,
  "activeListings": 287,
  "avgLiquidity": 76,
  "totalPositions": 7012
}
```

#### Get Market Heatmap
**GET** `/dashboard/heatmap`

Response:
```json
[
  {"label": "Tech", "value": 85},
  {"label": "Finance", "value": 72},
  {"label": "Healthcare", "value": 68}
]
```

#### Get Trend Data
**GET** `/dashboard/trends`

Query Parameters:
- `range` (optional): week, month, quarter, year

Response:
```json
[
  {"name": "Week 1", "liquidity": 65, "volume": 1200},
  {"name": "Week 2", "liquidity": 78, "volume": 1900}
]
```

---

### Company Routes

#### Get All Companies
**GET** `/company`

Response:
```json
[
  {
    "id": "comp_1",
    "name": "Tech Corp",
    "industry": "Technology",
    "totalJobs": 45
  }
]
```

#### Get Company by ID
**GET** `/company/:id`

#### Create Company
**POST** `/company`

Body:
```json
{
  "name": "New Company",
  "industry": "Technology",
  "email": "contact@company.com",
  "website": "www.company.com"
}
```

#### Update Company
**PUT** `/company/:id`

#### Delete Company
**DELETE** `/company/:id`

#### Get Company Jobs
**GET** `/company/:id/jobs`

---

### Analytics Routes

#### Get Market Overview
**GET** `/analytics/overview`

#### Get Segment Performance
**GET** `/analytics/segments`

#### Get Liquidity Trends
**GET** `/analytics/trends`

Query Parameters:
- `timeRange` (optional): week, month, quarter, year

#### Get Market Statistics
**GET** `/analytics/statistics`

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid request parameters"
}
```

### 401 Unauthorized
```json
{
  "error": "No token provided"
}
```

### 404 Not Found
```json
{
  "error": "Route not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## Rate Limiting
- API calls are limited to 1000 requests per hour per IP address
- Response headers include rate limit information

## Pagination
For list endpoints, pagination is available via query parameters:
- `page` (default: 1)
- `limit` (default: 20, max: 100)
