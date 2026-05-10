'use client';

import { Lock, Zap, TrendingUp, Brain, Star, CircleCheck as CheckCircle2 } from 'lucide-react';

const MOCK_AI_PREDICTIONS = [
  { asset: 'NVDA', price: '???', date: 'May 20', confidence: '94%', signal: 'STRONG BUY' },
  { asset: 'GOLD', price: '???', date: 'May 18', confidence: '88%', signal: 'BUY' },
  { asset: 'NVDA', price: '???', date: 'Jun 01', confidence: '91%', signal: 'STRONG BUY' },
  { asset: 'GOLD', price: '???', date: 'May 25', confidence: '82%', signal: 'HOLD' },
];

const FEATURES = [
  'AI price targets with 90%+ historical accuracy',
  'Real-time sentiment analysis from 50+ sources',
  'Institutional flow & dark pool activity',
  'Early access to high-conviction setups',
  'Priority leaderboard ranking boosts',
];

export default function PremiumWall() {
  return (
    <div className="card-terminal overflow-hidden relative">
      {/* Header */}
      <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: '#1e1e1e' }}>
        <div className="flex items-center gap-2">
          <Brain className="w-4 h-4" style={{ color: '#ffd700' }} />
          <span className="text-sm font-semibold" style={{ color: '#e8e8e8' }}>AI Oracle Predictions</span>
          <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: 'rgba(255,215,0,0.1)', color: '#ffd700', border: '1px solid rgba(255,215,0,0.2)' }}>
            PREMIUM
          </span>
        </div>
        <div className="flex items-center gap-1" style={{ color: '#ffd700' }}>
          {Array.from({length: 5}).map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-current" />
          ))}
        </div>
      </div>

      {/* Blurred predictions preview */}
      <div className="relative">
        <div className="premium-blur p-4 space-y-2.5">
          {MOCK_AI_PREDICTIONS.map((pred, i) => (
            <div
              key={i}
              className="flex items-center justify-between px-3 py-2.5 rounded-md"
              style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: 'rgba(255,215,0,0.1)' }}>
                  <Brain className="w-3.5 h-3.5" style={{ color: '#ffd700' }} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold font-mono" style={{ color: '#e8e8e8' }}>{pred.asset}</span>
                    <span className="text-xs font-bold font-mono" style={{ color: '#00d4aa' }}>${pred.price}</span>
                    <span className="text-xs" style={{ color: '#666' }}>by {pred.date}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs px-1.5 py-0.5 rounded font-semibold" style={{ background: 'rgba(0,212,170,0.1)', color: '#00d4aa', fontSize: '10px' }}>
                      {pred.signal}
                    </span>
                    <span className="text-xs font-mono" style={{ color: '#555' }}>Confidence: {pred.confidence}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <TrendingUp className="w-4 h-4 ml-auto" style={{ color: '#00d4aa' }} />
              </div>
            </div>
          ))}
        </div>

        {/* Lock overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ background: 'rgba(10,10,10,0.7)', backdropFilter: 'blur(2px)' }}>
          <div className="text-center px-6 py-6 rounded-xl max-w-xs w-full mx-4" style={{ background: 'rgba(17,17,17,0.95)', border: '1px solid rgba(255,215,0,0.2)' }}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3" style={{ background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.3)' }}>
              <Lock className="w-5 h-5" style={{ color: '#ffd700' }} />
            </div>
            <h3 className="text-sm font-bold mb-1" style={{ color: '#e8e8e8' }}>Unlock AI Oracle</h3>
            <p className="text-xs mb-4 leading-relaxed" style={{ color: '#666' }}>
              Get access to our AI-powered price predictions with 90%+ accuracy track record.
            </p>
            <button
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-bold transition-all hover:opacity-90 active:scale-95"
              style={{ background: 'linear-gradient(135deg, #ffd700, #f97316)', color: '#000' }}
            >
              <Zap className="w-4 h-4" />
              Subscribe to Premium
            </button>
            <p className="text-xs mt-2" style={{ color: '#444' }}>From $29/mo · Cancel anytime</p>
          </div>
        </div>
      </div>

      {/* Feature list */}
      <div className="px-4 py-4 border-t" style={{ borderColor: '#1e1e1e' }}>
        <p className="text-xs font-semibold mb-3" style={{ color: '#666', letterSpacing: '0.05em' }}>WHAT YOU GET</p>
        <div className="space-y-2">
          {FEATURES.map((f, i) => (
            <div key={i} className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#ffd700' }} />
              <span className="text-xs" style={{ color: '#777' }}>{f}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
