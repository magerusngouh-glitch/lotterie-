-- Schéma initial pour Programme DAVRANE

CREATE TABLE users (
  id UUID PRIMARY KEY,
  phone VARCHAR(32) UNIQUE NOT NULL,
  first_name VARCHAR(120) NOT NULL,
  last_name VARCHAR(120) NOT NULL,
  country VARCHAR(80) NOT NULL,
  age INTEGER NOT NULL,
  education_level VARCHAR(80),
  job_status VARCHAR(80),
  travel_goal TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE wallets (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  currency VARCHAR(16) NOT NULL,
  balance NUMERIC(12, 2) NOT NULL DEFAULT 0,
  min_balance NUMERIC(12, 2) NOT NULL DEFAULT 500,
  status VARCHAR(32) NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE transactions (
  id UUID PRIMARY KEY,
  wallet_id UUID REFERENCES wallets(id) ON DELETE CASCADE,
  type VARCHAR(16) NOT NULL,
  amount NUMERIC(12, 2) NOT NULL,
  source VARCHAR(120),
  status VARCHAR(32) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE lottery_months (
  id UUID PRIMARY KEY,
  month INTEGER NOT NULL,
  year INTEGER NOT NULL,
  total_pool NUMERIC(12, 2) NOT NULL DEFAULT 0,
  draw_date DATE,
  status VARCHAR(32) NOT NULL
);

CREATE TABLE lottery_participations (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  lottery_id UUID REFERENCES lottery_months(id) ON DELETE CASCADE,
  country_selected VARCHAR(80) NOT NULL,
  amount_paid NUMERIC(12, 2) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE lottery_winners (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  lottery_id UUID REFERENCES lottery_months(id) ON DELETE CASCADE,
  country VARCHAR(80) NOT NULL,
  prize_description TEXT,
  status VARCHAR(32) NOT NULL
);

CREATE TABLE countries (
  id UUID PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  visa_type VARCHAR(120),
  requirements TEXT,
  citizen_laws TEXT
);

CREATE TABLE content (
  id UUID PRIMARY KEY,
  country_id UUID REFERENCES countries(id) ON DELETE CASCADE,
  type VARCHAR(32) NOT NULL,
  title VARCHAR(160) NOT NULL,
  description TEXT,
  url TEXT
);

CREATE TABLE partners (
  id UUID PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  logo_url TEXT,
  country VARCHAR(80) NOT NULL,
  description TEXT
);
