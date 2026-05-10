'use client';

import { useEffect, useState } from 'react';
import { Trophy, TrendingUp, TrendingDown, Minus, Flame, Medal } from 'lucide-react';
import { supabase, type LeaderboardEntry } from '@/lib/supabase';

const RANK_STYLES: Record<number, { color: string; bg: string; icon?: React.ReactNode }> = {
  1: { color: '#ffd700', bg: 'rgba(255, 215, 0, 0.1)', icon: <Trophy className="w-3.5 h-3.5" style={{ color: '#ffd700' }} /> },
  2: { color: '#c0c0c0', bg: 'rgba(192, 192, 192, 0.08)' },
  3: { color: '#cd7f32', bg: 'rgba(205, 127, 50, 0.08)' },
};

const AVATAR_COLORS = [
  ['#00d4aa', '#003d30'],
  ['#00a8ff', '#002a40'],
  ['#ffd700', '#403200'],
  ['#ff6b6b', '#400000'],
  ['#a855f7', '#2a0040'],
  ['#f97316', '#401800'],
  ['#22c55e', '#002a10'],
  ['#ec4899', '#400020'],
  ['#14b8a6', '#002020'],
  ['#f59e0b', '#402000'],
];

function getAvatarColor(name: string) {
  const idx = name.charCodeAt(0) % AVATAR_COLORS.length;
  return AVATAR_COLORS[idx];
}

function getAccuracyBarColor(score: number) {
  if (score >= 85) return '#00d4aa';
  if (score >= 70) return '#ffd700';
  if (score >= 55) return '#f97316';
  return '#ff4757';
}

export default function Leaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    supabase
      .from('leaderboard')
      .select('*')
      .order('accuracy_score', { ascending: false })
      .then(({ data }) => {
        if (data) setEntries(data as LeaderboardEntry[]);
        setLoading(false);
      });
  }, []);

  return (
    <div className="card-terminal">
      {/* Header */}
      <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: '#1e1e1e' }}>
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4" style={{ color: '#ffd700' }} />
          <span className="text-sm font-semibold" style={{ color: '#e8e8e8' }}>Top Predictors</span>
        </div>
        <div className="text-xs" style={{ color: '#444' }}>Updated daily</div>
      </div>

      {/* Column headers */}
      <div className="grid px-4 py-2 border-b" style={{ borderColor: '#141414', gridTemplateColumns: '32px 1fr 80px 60px 80px' }}>
        {['#', 'TRADER', 'ACCURACY', 'STREAK', 'PREDS'].map(h => (
          <span key={h} className="text-xs font-medium" style={{ color: '#444', fontFamily: 'monospace', letterSpacing: '0.05em' }}>{h}</span>
        ))}
      </div>

      {/* Rows */}
      <div>
        {loading ? (
          Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="px-4 py-3 border-b" style={{ borderColor: '#141414' }}>
              <div className="flex items-center gap-3">
                <div className="w-6 h-4 rounded animate-pulse" style={{ background: '#1a1a1a' }} />
                <div className="w-8 h-8 rounded-full animate-pulse" style={{ background: '#1a1a1a' }} />
                <div className="h-4 w-28 rounded animate-pulse" style={{ background: '#1a1a1a' }} />
                <div className="ml-auto h-4 w-16 rounded animate-pulse" style={{ background: '#141414' }} />
              </div>
            </div>
          ))
        ) : (
          entries.map((entry, idx) => {
            const rank = idx + 1;
            const rankStyle = RANK_STYLES[rank];
            const [textColor, bgColor] = getAvatarColor(entry.username);
            const barColor = getAccuracyBarColor(entry.accuracy_score);
            const isHovered = hoveredId === entry.id;

            return (
              <div
                key={entry.id}
                className="grid px-4 py-3 border-b transition-all cursor-default items-center"
                style={{
                  borderColor: '#141414',
                  gridTemplateColumns: '32px 1fr 80px 60px 80px',
                  background: isHovered ? 'rgba(255,255,255,0.02)' : rankStyle ? rankStyle.bg : 'transparent',
                }}
                onMouseEnter={() => setHoveredId(entry.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Rank */}
                <div className="flex items-center">
                  {rankStyle?.icon || (
                    <span className="text-sm font-bold font-mono" style={{ color: rankStyle?.color || '#444' }}>{rank}</span>
                  )}
                </div>

                {/* Trader */}
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: bgColor, color: textColor, border: `1px solid ${textColor}22` }}
                  >
                    {entry.username.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-semibold truncate" style={{ color: rankStyle?.color || '#ccc' }}>
                        {entry.username}
                      </span>
                      {entry.streak >= 3 && (
                        <Flame className="w-3 h-3 flex-shrink-0" style={{ color: '#f97316' }} />
                      )}
                    </div>
                    {/* rank change */}
                    <div className="flex items-center gap-0.5 mt-0.5">
                      {entry.rank_change > 0 ? (
                        <>
                          <TrendingUp className="w-2.5 h-2.5" style={{ color: '#00d4aa' }} />
                          <span className="text-xs font-mono" style={{ color: '#00d4aa', fontSize: '10px' }}>+{entry.rank_change}</span>
                        </>
                      ) : entry.rank_change < 0 ? (
                        <>
                          <TrendingDown className="w-2.5 h-2.5" style={{ color: '#ff4757' }} />
                          <span className="text-xs font-mono" style={{ color: '#ff4757', fontSize: '10px' }}>{entry.rank_change}</span>
                        </>
                      ) : (
                        <Minus className="w-2.5 h-2.5" style={{ color: '#444' }} />
                      )}
                    </div>
                  </div>
                </div>

                {/* Accuracy */}
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold font-mono" style={{ color: barColor }}>
                      {entry.accuracy_score.toFixed(1)}%
                    </span>
                  </div>
                  <div className="mt-1 h-1 rounded-full overflow-hidden" style={{ background: '#1a1a1a', width: '60px' }}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${entry.accuracy_score}%`, background: barColor }}
                    />
                  </div>
                </div>

                {/* Streak */}
                <div className="flex items-center gap-1">
                  {entry.streak > 0 && <Flame className="w-3 h-3" style={{ color: entry.streak >= 5 ? '#f97316' : '#555' }} />}
                  <span className="text-xs font-mono font-semibold" style={{ color: entry.streak >= 5 ? '#f97316' : '#555' }}>
                    {entry.streak}W
                  </span>
                </div>

                {/* Predictions */}
                <div>
                  <span className="text-xs font-mono" style={{ color: '#555' }}>{entry.total_predictions}</span>
                  <span className="text-xs" style={{ color: '#333', marginLeft: '2px' }}>/{entry.correct_predictions}✓</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
