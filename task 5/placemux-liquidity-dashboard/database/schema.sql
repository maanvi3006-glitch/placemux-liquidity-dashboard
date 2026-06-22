-- PlaceMux Liquidity Dashboard Database Schema

-- Companies Table
CREATE TABLE companies (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  industry VARCHAR(100),
  email VARCHAR(255),
  phone VARCHAR(20),
  website VARCHAR(255),
  logo VARCHAR(255),
  description TEXT,
  total_jobs INT DEFAULT 0,
  open_positions INT DEFAULT 0,
  filled_positions INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_industry (industry),
  INDEX idx_created_at (created_at)
);

-- Jobs Table
CREATE TABLE jobs (
  id VARCHAR(255) PRIMARY KEY,
  company_id VARCHAR(255) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  requirements TEXT,
  salary_min DECIMAL(12, 2),
  salary_max DECIMAL(12, 2),
  salary_currency VARCHAR(3) DEFAULT 'USD',
  status ENUM('open', 'filled', 'closed') DEFAULT 'open',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  filled_at TIMESTAMP NULL,
  closed_at TIMESTAMP NULL,
  FOREIGN KEY (company_id) REFERENCES companies(id),
  INDEX idx_company_id (company_id),
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
);

-- Candidates Table
CREATE TABLE candidates (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE,
  phone VARCHAR(20),
  skills TEXT,
  years_experience INT,
  current_company VARCHAR(255),
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_created_at (created_at)
);

-- Job Applications Table
CREATE TABLE job_applications (
  id VARCHAR(255) PRIMARY KEY,
  job_id VARCHAR(255) NOT NULL,
  candidate_id VARCHAR(255) NOT NULL,
  status VARCHAR(50) DEFAULT 'applied',
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (job_id) REFERENCES jobs(id),
  FOREIGN KEY (candidate_id) REFERENCES candidates(id),
  INDEX idx_job_id (job_id),
  INDEX idx_candidate_id (candidate_id),
  INDEX idx_status (status)
);

-- Metrics Table
CREATE TABLE metrics (
  id VARCHAR(255) PRIMARY KEY,
  date DATE NOT NULL,
  liquidity DECIMAL(5, 2),
  active_listings INT,
  filled_positions INT,
  market_participants INT,
  avg_fill_rate DECIMAL(5, 2),
  segment VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_date_segment (date, segment),
  INDEX idx_date (date),
  INDEX idx_segment (segment)
);

-- Market Segments Table
CREATE TABLE market_segments (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  liquidity DECIMAL(5, 2),
  total_companies INT,
  total_positions INT,
  filled_positions INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
