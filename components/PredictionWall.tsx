'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Clock, Users, RefreshCw } from 'lucide-react';
import { supabase, type Prediction } from '@/lib/supabase';

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function getInitials(name: string) {
  return name.slice(0, 2).toUpperCase();
}

const AVATAR_COLORS = [
  ['#00d4aa', '#003d30'],
  ['#00a8ff', '#002a40'],
  ['#ffd700', '#403200'],
  ['#ff6b6b', '#400000'],
  ['#a855f7', '#2a0040'],
  ['#f97316', '#401800'],
];

function getAvatarColor(name: string) {
  const idx = name.charCodeAt(0) % AVATAR_COLORS.length;
  return AVATAR_COLORS[idx];
}

interface PredictionWallProps {
  refreshTrigger: number;
}

export default function PredictionWall({ refreshTrigger }: PredictionWallProps) {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'NVDA' | 'GOLD'>('all');
  const [newIds, setNewIds] = useState<Set<string>>(new Set());

  const fetchPredictions = async () => {
    const { data } = await supabase
      .from('predictions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(30);
    if (data) {
      const existing = new Set(predictions.map(p => p.id));
      const incoming = data as Prediction[];
      const fresh = new Set(incoming.filter(p => !existing.has(p.id)).map(p => p.id));
      if (fresh.size > 0) setNewIds(fresh);
      setPredictions(incoming);
      setLoading(false);
      if (fresh.size > 0) setTimeout(() => setNewIds(new Set()), 2000);
    }
  };

  useEffect(() => {
    fetchPredictions();
  }, [refreshTrigger]);

  useEffect(() => {
    // Real-time subscription
    const channel = supabase
      .channel('predictions-realtime')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'predictions' }, () => {
        fetchPredictions();
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  const filtered = filter === 'all' ? predictions : predictions.filter(p => p.asset === filter);

  return (
    <div className="card-terminal flex flex-col" style={{ minHeight: '500px' }}>
      {/* Header */}
      <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: '#1e1e1e' }}>
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4" style={{ color: '#00d4aa' }} />
          <span className="text-sm font-semibold" style={{ color: '#e8e8e8' }}>Prediction Wall</span>
          <span className="text-xs px-1.5 py-0.5 rounded font-mono" style={{ background: '#1a1a1a', color: '#555', border: '1px solid #2a2a2a' }}>
            {filtered.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {(['all', 'NVDA', 'GOLD'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-2.5 py-1 rounded text-xs font-medium font-mono transition-all"
              style={{
                background: filter === f ? '#1e1e1e' : 'transparent',
                color: filter === f ? '#00d4aa' : '#444',
                border: filter === f ? '1px solid #2a2a2a' : '1px solid transparent',
              }}
            >
              {f === 'all' ? 'ALL' : f}
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      <div className="flex-1 overflow-y-auto" style={{ maxHeight: '460px' }}>
        {loading ? (
          <div className="space-y-0">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="px-4 py-3 border-b" style={{ borderColor: '#141414' }}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full animate-pulse" style={{ background: '#1a1a1a' }} />
                  <div className="flex-1 space-y-1.5">
                    <div className="h-3 w-32 rounded animate-pulse" style={{ background: '#1a1a1a' }} />
                    <div className="h-3 w-48 rounded animate-pulse" style={{ background: '#141414' }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex items-center justify-center h-32">
            <p className="text-sm" style={{ color: '#444' }}>No predictions yet. Be the first!</p>
          </div>
        ) : (
          <div>
            {filtered.map((pred) => {
              const isUp = pred.target_price > pred.current_price_at_submission;
              const pct = pred.current_price_at_submission > 0
                ? (((pred.target_price - pred.current_price_at_submission) / pred.current_price_at_submission) * 100).toFixed(1)
                : '0';
              const [textColor, bgColor] = getAvatarColor(pred.username);
              const isNew = newIds.has(pred.id);

              return (
                <div
                  key={pred.id}
                  className={`px-4 py-3 border-b transition-all ${isNew ? 'animate-slide-up' : ''}`}
                  style={{
                    borderColor: '#141414',
                    background: isNew ? 'rgba(0,212,170,0.03)' : 'transparent',
                  }}
                >
                  <div className="flex items-start gap-3">
                    {/* Avatar */}
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ background: bgColor, color: textColor, border: `1px solid ${textColor}22` }}
                    >
                      {getInitials(pred.username)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-semibold" style={{ color: '#ccc' }}>{pred.username}</span>
                        <span className="text-xs" style={{ color: '#444' }}>predicts</span>
                        <span className="text-xs font-bold font-mono px-1.5 py-0.5 rounded" style={{ background: '#1a1a1a', color: '#00d4aa', border: '1px solid #2a2a2a' }}>
                          {pred.asset}
                        </span>
                        <span className="text-xs" style={{ color: '#444' }}>at</span>
                        <span className="text-xs font-bold font-mono" style={{ color: '#e8e8e8' }}>${pred.target_price.toLocaleString()}</span>
                        <span
                          className="text-xs font-mono font-semibold flex items-center gap-0.5"
                          style={{ color: isUp ? '#00d4aa' : '#ff4757' }}
                        >
                          {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {isUp ? '+' : ''}{pct}%
                        </span>
                      </div>

                      <div className="flex items-center gap-3 mt-1">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" style={{ color: '#444' }} />
                          <span className="text-xs" style={{ color: '#555' }}>
                            by {new Date(pred.target_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                        </div>
                        <span className="text-xs" style={{ color: '#333' }}>·</span>
                        <span className="text-xs" style={{ color: '#444' }}>{timeAgo(pred.created_at)}</span>
                        {pred.accuracy_score !== null && (
                          <>
                            <span className="text-xs" style={{ color: '#333' }}>·</span>
                            <span className="text-xs font-mono font-semibold" style={{ color: '#00d4aa' }}>
                              {pred.accuracy_score.toFixed(1)}% acc
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Asset badge */}
                    <div className="flex-shrink-0">
                      <div
                        className="w-1.5 h-1.5 rounded-full mt-1.5"
                        style={{ background: isUp ? '#00d4aa' : '#ff4757' }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-2.5 border-t flex items-center justify-between" style={{ borderColor: '#1e1e1e' }}>
        <span className="text-xs" style={{ color: '#444' }}>Updates in real-time</span>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full animate-pulse-dot" style={{ background: '#00d4aa' }} />
          <span className="text-xs" style={{ color: '#00d4aa' }}>Live</span>
        </div>
      </div>
    </div>
  );
}
