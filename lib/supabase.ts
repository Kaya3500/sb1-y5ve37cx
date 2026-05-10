import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Prediction = {
  id: string;
  username: string;
  asset: string;
  target_price: number;
  target_date: string;
  current_price_at_submission: number;
  actual_price: number | null;
  accuracy_score: number | null;
  created_at: string;
};

export type LeaderboardEntry = {
  id: string;
  username: string;
  avatar_seed: string;
  total_predictions: number;
  correct_predictions: number;
  accuracy_score: number;
  streak: number;
  rank_change: number;
  updated_at: string;
};
