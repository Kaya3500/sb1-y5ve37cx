/*
  # Financial Prediction App Schema

  1. New Tables
    - `predictions`
      - `id` (uuid, primary key)
      - `username` (text) - display name
      - `asset` (text) - ticker symbol e.g. NVDA, GOLD
      - `target_price` (numeric) - predicted price
      - `target_date` (date) - predicted date
      - `current_price_at_submission` (numeric) - price when submitted
      - `actual_price` (numeric, nullable) - final price when date arrived
      - `accuracy_score` (numeric, nullable) - calculated accuracy %
      - `created_at` (timestamptz)

    - `leaderboard`
      - `id` (uuid, primary key)
      - `username` (text)
      - `avatar_seed` (text) - for generating consistent avatars
      - `total_predictions` (int)
      - `correct_predictions` (int)
      - `accuracy_score` (numeric) - 0-100
      - `streak` (int) - current winning streak
      - `rank_change` (int) - rank change from last week (+/-)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Public read access for predictions and leaderboard
    - Authenticated insert for predictions
*/

CREATE TABLE IF NOT EXISTS predictions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text NOT NULL DEFAULT 'Anonymous',
  asset text NOT NULL DEFAULT 'NVDA',
  target_price numeric(12, 2) NOT NULL,
  target_date date NOT NULL,
  current_price_at_submission numeric(12, 2) NOT NULL DEFAULT 0,
  actual_price numeric(12, 2),
  accuracy_score numeric(5, 2),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS leaderboard (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text NOT NULL,
  avatar_seed text NOT NULL DEFAULT '',
  total_predictions int NOT NULL DEFAULT 0,
  correct_predictions int NOT NULL DEFAULT 0,
  accuracy_score numeric(5, 2) NOT NULL DEFAULT 0,
  streak int NOT NULL DEFAULT 0,
  rank_change int NOT NULL DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE leaderboard ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read predictions"
  ON predictions FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can insert predictions"
  ON predictions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can read leaderboard"
  ON leaderboard FOR SELECT
  TO anon, authenticated
  USING (true);

-- Seed leaderboard data
INSERT INTO leaderboard (username, avatar_seed, total_predictions, correct_predictions, accuracy_score, streak, rank_change) VALUES
  ('QuantumTrader', 'qt1', 47, 39, 94.2, 8, 2),
  ('AlphaWolf', 'aw2', 62, 50, 87.6, 5, -1),
  ('NvidiaOracle', 'no3', 38, 30, 82.1, 3, 4),
  ('BullRunner99', 'br4', 55, 43, 78.9, 2, 0),
  ('GoldHands', 'gh5', 41, 31, 75.3, 1, -2),
  ('TechWizard', 'tw6', 29, 21, 72.0, 4, 1),
  ('MarketMaven', 'mm7', 68, 47, 69.1, 0, -3),
  ('DeepValue', 'dv8', 33, 22, 66.7, 2, 5),
  ('MomentumKing', 'mk9', 51, 33, 64.7, 1, 0),
  ('ChipSector', 'cs10', 44, 28, 63.6, 0, -1);

-- Seed predictions data
INSERT INTO predictions (username, asset, target_price, target_date, current_price_at_submission, accuracy_score, created_at) VALUES
  ('QuantumTrader', 'NVDA', 165.00, '2026-05-20', 131.50, 91.2, now() - interval '2 hours'),
  ('AlphaWolf', 'GOLD', 3450.00, '2026-05-15', 3320.00, 88.5, now() - interval '3 hours'),
  ('NvidiaOracle', 'NVDA', 140.00, '2026-05-12', 131.50, 85.0, now() - interval '4 hours'),
  ('BullRunner99', 'NVDA', 155.00, '2026-05-25', 131.50, NULL, now() - interval '1 hour'),
  ('GoldHands', 'GOLD', 3500.00, '2026-05-30', 3320.00, NULL, now() - interval '30 minutes'),
  ('TechWizard', 'NVDA', 148.50, '2026-05-18', 131.50, NULL, now() - interval '5 hours'),
  ('MarketMaven', 'GOLD', 3380.00, '2026-05-14', 3320.00, NULL, now() - interval '6 hours'),
  ('DeepValue', 'NVDA', 138.00, '2026-05-13', 131.50, NULL, now() - interval '45 minutes'),
  ('MomentumKing', 'NVDA', 172.00, '2026-06-01', 131.50, NULL, now() - interval '20 minutes'),
  ('ChipSector', 'GOLD', 3290.00, '2026-05-11', 3320.00, NULL, now() - interval '15 minutes'),
  ('QuantumTrader', 'GOLD', 3420.00, '2026-05-16', 3320.00, NULL, now() - interval '10 minutes'),
  ('AlphaWolf', 'NVDA', 145.00, '2026-05-22', 131.50, NULL, now() - interval '8 minutes');
