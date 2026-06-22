-- Seed Data for PlaceMux Liquidity Dashboard

-- Insert Market Segments
INSERT INTO market_segments (id, name, liquidity, total_companies, total_positions, filled_positions) VALUES
('seg_1', 'Technology', 85, 45, 512, 435),
('seg_2', 'Finance', 72, 32, 287, 207),
('seg_3', 'Healthcare', 68, 28, 198, 135),
('seg_4', 'Retail', 55, 22, 145, 80),
('seg_5', 'Manufacturing', 48, 18, 89, 43);

-- Insert Companies
INSERT INTO companies (id, name, industry, email, phone, website, total_jobs, open_positions, filled_positions) VALUES
('comp_1', 'Tech Corp', 'Technology', 'hr@techcorp.com', '555-0001', 'www.techcorp.com', 45, 12, 33),
('comp_2', 'Finance Inc', 'Finance', 'careers@financeinc.com', '555-0002', 'www.financeinc.com', 28, 8, 20),
('comp_3', 'Health Solutions', 'Healthcare', 'jobs@healthsol.com', '555-0003', 'www.healthsol.com', 35, 15, 20),
('comp_4', 'RetailPro', 'Retail', 'hr@retailpro.com', '555-0004', 'www.retailpro.com', 22, 10, 12),
('comp_5', 'ManuTech', 'Manufacturing', 'jobs@manutec.com', '555-0005', 'www.manutec.com', 18, 7, 11);

-- Insert Sample Jobs
INSERT INTO jobs (id, company_id, title, description, status, salary_min, salary_max) VALUES
('job_1', 'comp_1', 'Senior Developer', 'Looking for experienced full-stack developer', 'open', 120000, 160000),
('job_2', 'comp_1', 'Product Manager', 'Lead product strategy and roadmap', 'filled', 130000, 170000),
('job_3', 'comp_2', 'Financial Analyst', 'Analyze market trends and data', 'open', 80000, 120000),
('job_4', 'comp_3', 'Clinical Coordinator', 'Coordinate clinical operations', 'filled', 50000, 70000),
('job_5', 'comp_4', 'Store Manager', 'Manage retail store operations', 'open', 50000, 75000);

-- Insert Daily Metrics
INSERT INTO metrics (id, date, liquidity, active_listings, filled_positions, market_participants, avg_fill_rate, segment) VALUES
('met_1', DATE_SUB(CURDATE(), INTERVAL 6 DAY), 65, 6500, 4225, 145, 65, NULL),
('met_2', DATE_SUB(CURDATE(), INTERVAL 5 DAY), 68, 6750, 4590, 147, 68, NULL),
('met_3', DATE_SUB(CURDATE(), INTERVAL 4 DAY), 72, 6900, 4968, 149, 72, NULL),
('met_4', DATE_SUB(CURDATE(), INTERVAL 3 DAY), 70, 6850, 4795, 148, 70, NULL),
('met_5', DATE_SUB(CURDATE(), INTERVAL 2 DAY), 75, 7000, 5250, 150, 75, NULL),
('met_6', DATE_SUB(CURDATE(), INTERVAL 1 DAY), 76, 7012, 5370, 150, 77, NULL),
('met_7', CURDATE(), 76.5, 7012, 5370, 150, 77, NULL);
