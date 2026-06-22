-- Useful Queries for PlaceMux Dashboard

-- 1. Get market overview
SELECT 
  COUNT(DISTINCT c.id) as total_companies,
  COUNT(DISTINCT j.id) as active_listings,
  AVG(CASE WHEN j.status = 'filled' THEN 1 ELSE 0 END) * 100 as avg_fill_rate,
  SUM(c.total_jobs) as total_positions
FROM companies c
LEFT JOIN jobs j ON c.id = j.company_id;

-- 2. Get segment performance
SELECT 
  m.segment,
  AVG(m.liquidity) as avg_liquidity,
  COUNT(DISTINCT c.id) as total_companies,
  SUM(j.id IS NOT NULL) as total_positions
FROM market_segments m
LEFT JOIN companies c ON c.industry = m.name
LEFT JOIN jobs j ON c.id = j.company_id
GROUP BY m.segment;

-- 3. Get liquidity trends
SELECT 
  date,
  AVG(liquidity) as daily_liquidity,
  SUM(active_listings) as daily_listings,
  SUM(filled_positions) as daily_filled
FROM metrics
WHERE date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
GROUP BY date
ORDER BY date DESC;

-- 4. Get top performing companies
SELECT 
  c.name,
  c.industry,
  COUNT(j.id) as total_jobs,
  SUM(CASE WHEN j.status = 'open' THEN 1 ELSE 0 END) as open_positions,
  SUM(CASE WHEN j.status = 'filled' THEN 1 ELSE 0 END) as filled_positions,
  ROUND(SUM(CASE WHEN j.status = 'filled' THEN 1 ELSE 0 END) / COUNT(j.id) * 100, 2) as fill_rate
FROM companies c
LEFT JOIN jobs j ON c.id = j.company_id
GROUP BY c.id
ORDER BY fill_rate DESC;

-- 5. Get candidate application stats
SELECT 
  j.title,
  c.name as company,
  COUNT(ja.id) as total_applications,
  SUM(CASE WHEN ja.status = 'applied' THEN 1 ELSE 0 END) as pending
FROM jobs j
LEFT JOIN companies c ON j.company_id = c.id
LEFT JOIN job_applications ja ON j.id = ja.job_id
WHERE j.status = 'open'
GROUP BY j.id;

-- 6. Get weekly growth metrics
SELECT 
  DATE(created_at) as week_start,
  COUNT(DISTINCT company_id) as new_companies,
  COUNT(DISTINCT id) as new_jobs,
  AVG(salary_min + salary_max) / 2 as avg_salary
FROM jobs
WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
GROUP BY DATE(created_at)
ORDER BY week_start DESC;
