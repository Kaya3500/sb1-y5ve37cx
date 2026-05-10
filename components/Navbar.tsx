'use client';

import { TrendingUp, Zap, Bell, User, Activity } from 'lucide-react';

const TICKERS = [
  { sym: 'NVDA', price: '131.50', change: '+4.82', pct: '+3.80%', up: true },
  { sym: 'GOLD', price: '3,320.40', change: '+18.20', pct: '+0.55%', up: true },
  { sym: 'AAPL', price: '201.36', change: '-1.24', pct: '-0.61%', up: false },
  { sym: 'TSLA', price: '284.65', change: '+9.41', pct: '+3.42%', up: true },
  { sym: 'SPY', price: '524.87', change: '+2.13', pct: '+0.41%', up: true },
  { sym: 'QQQ', price: '448.22', change: '-0.87', pct: '-0.19%', up: false },
  { sym: 'MSFT', price: '422.50', change: '+3.75', pct: '+0.90%', up: true },
  { sym: 'AMD', price: '158.30', change: '+6.20', pct: '+4.08%', up: true },
];

export default function Navbar() {
  const doubled = [...TICKERS, ...TICKERS];

  return (
    <header className="fixed top-0 left-0 right-0 z-50" style={{ background: '#0a0a0a', borderBottom: '1px solid #1a1a1a' }}>
      {/* Main nav */}
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #00d4aa, #00a8ff)' }}>
              <Activity className="w-4 h-4 text-black" />
            </div>
            <span className="font-bold text-base tracking-tight" style={{ color: '#e8e8e8' }}>
              Oracle<span className="gradient-green">Markets</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-1 ml-4">
            {['Dashboard', 'Predictions', 'Leaderboard', 'Analysis'].map((item, i) => (
              <button
                key={item}
                className="px-3 py-1.5 text-xs font-medium rounded-md transition-all"
                style={{
                  color: i === 0 ? '#00d4aa' : '#666',
                  background: i === 0 ? 'rgba(0, 212, 170, 0.08)' : 'transparent',
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md" style={{ background: 'rgba(0, 212, 170, 0.08)', border: '1px solid rgba(0, 212, 170, 0.2)' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse-dot" style={{ background: '#00d4aa' }} />
            <span className="text-xs font-medium" style={{ color: '#00d4aa' }}>LIVE</span>
          </div>

          <button className="p-2 rounded-md hover:bg-white/5 transition-colors" style={{ color: '#666' }}>
            <Bell className="w-4 h-4" />
          </button>

          <button className="flex items-center gap-2 px-3 py-1.5 rounded-md" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#ccc' }}>
            <User className="w-3.5 h-3.5" />
            <span className="text-xs font-medium hidden sm:inline">Account</span>
          </button>

          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold" style={{ background: 'linear-gradient(135deg, #00d4aa, #00a8ff)', color: '#000' }}>
            <Zap className="w-3.5 h-3.5" />
            Premium
          </button>
        </div>
      </div>

      {/* Ticker tape */}
      <div className="overflow-hidden py-1.5 border-t" style={{ borderColor: '#141414', background: '#080808' }}>
        <div className="ticker-track flex gap-8 whitespace-nowrap" style={{ width: 'max-content' }}>
          {doubled.map((t, i) => (
            <div key={i} className="flex items-center gap-2 text-xs">
              <span className="font-semibold tracking-wide" style={{ color: '#e8e8e8', fontFamily: 'monospace' }}>{t.sym}</span>
              <span className="font-mono" style={{ color: '#aaa' }}>{t.price}</span>
              <span className="font-mono font-medium" style={{ color: t.up ? '#00d4aa' : '#ff4757' }}>
                {t.change} ({t.pct})
              </span>
              <span style={{ color: '#2a2a2a' }}>|</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
