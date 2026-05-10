'use client';

import { useState } from 'react';
import { Target, Calendar, TrendingUp, TrendingDown, Send, ChevronDown } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const ASSET_PRICES: Record<string, number> = {
  NVDA: 131.50,
  GOLD: 3320.40,
};

interface PredictionFormProps {
  selectedAsset: string;
  onPredictionSubmitted: () => void;
}

export default function PredictionForm({ selectedAsset, onPredictionSubmitted }: PredictionFormProps) {
  const [asset, setAsset] = useState(selectedAsset);
  const [targetPrice, setTargetPrice] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [username, setUsername] = useState('');
  const [direction, setDirection] = useState<'bull' | 'bear'>('bull');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const currentPrice = ASSET_PRICES[asset] || ASSET_PRICES['NVDA'];
  const priceNum = parseFloat(targetPrice);
  const pctChange = priceNum && currentPrice ? (((priceNum - currentPrice) / currentPrice) * 100).toFixed(2) : null;
  const isUp = priceNum > currentPrice;

  const today = new Date();
  const minDate = new Date(today);
  minDate.setDate(minDate.getDate() + 1);
  const maxDate = new Date(today);
  maxDate.setFullYear(maxDate.getFullYear() + 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetPrice || !targetDate) return;

    setSubmitting(true);
    try {
      await supabase.from('predictions').insert({
        username: username || 'Anonymous',
        asset,
        target_price: parseFloat(targetPrice),
        target_date: targetDate,
        current_price_at_submission: currentPrice,
      });
      setSuccess(true);
      setTargetPrice('');
      setTargetDate('');
      onPredictionSubmitted();
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card-terminal">
      <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: '#1e1e1e' }}>
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4" style={{ color: '#00d4aa' }} />
          <span className="text-sm font-semibold" style={{ color: '#e8e8e8' }}>Submit Prediction</span>
        </div>
        <div className="text-xs px-2 py-0.5 rounded" style={{ background: 'rgba(0,212,170,0.08)', color: '#00d4aa', border: '1px solid rgba(0,212,170,0.15)' }}>
          +50 pts on accuracy
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        {/* Asset selector */}
        <div>
          <label className="text-xs font-medium mb-1.5 block" style={{ color: '#666' }}>ASSET</label>
          <div className="relative">
            <select
              value={asset}
              onChange={e => setAsset(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md text-sm font-semibold appearance-none cursor-pointer outline-none"
              style={{
                background: '#1a1a1a',
                border: '1px solid #2a2a2a',
                color: '#e8e8e8',
                fontFamily: 'monospace',
              }}
            >
              <option value="NVDA">NVDA — Nvidia Corporation</option>
              <option value="GOLD">GOLD — Gold Spot (XAU/USD)</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: '#555' }} />
          </div>
        </div>

        {/* Current price display */}
        <div className="flex items-center justify-between px-3 py-2 rounded-md" style={{ background: '#0f0f0f', border: '1px solid #1a1a1a' }}>
          <span className="text-xs" style={{ color: '#555' }}>Current Price</span>
          <span className="text-sm font-bold font-mono" style={{ color: '#00d4aa' }}>
            ${currentPrice.toLocaleString()}
          </span>
        </div>

        {/* Direction toggle */}
        <div>
          <label className="text-xs font-medium mb-1.5 block" style={{ color: '#666' }}>DIRECTION</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setDirection('bull')}
              className="flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-semibold transition-all"
              style={{
                background: direction === 'bull' ? 'rgba(0,212,170,0.12)' : '#1a1a1a',
                border: direction === 'bull' ? '1px solid rgba(0,212,170,0.4)' : '1px solid #2a2a2a',
                color: direction === 'bull' ? '#00d4aa' : '#555',
              }}
            >
              <TrendingUp className="w-4 h-4" />
              Bullish
            </button>
            <button
              type="button"
              onClick={() => setDirection('bear')}
              className="flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-semibold transition-all"
              style={{
                background: direction === 'bear' ? 'rgba(255,71,87,0.12)' : '#1a1a1a',
                border: direction === 'bear' ? '1px solid rgba(255,71,87,0.4)' : '1px solid #2a2a2a',
                color: direction === 'bear' ? '#ff4757' : '#555',
              }}
            >
              <TrendingDown className="w-4 h-4" />
              Bearish
            </button>
          </div>
        </div>

        {/* Target price */}
        <div>
          <label className="text-xs font-medium mb-1.5 block" style={{ color: '#666' }}>TARGET PRICE</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-mono" style={{ color: '#555' }}>$</span>
            <input
              type="number"
              value={targetPrice}
              onChange={e => setTargetPrice(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="0"
              required
              className="w-full pl-7 pr-20 py-2.5 rounded-md text-sm font-mono outline-none transition-all"
              style={{
                background: '#1a1a1a',
                border: '1px solid #2a2a2a',
                color: '#e8e8e8',
              }}
              onFocus={e => { e.target.style.borderColor = '#00d4aa'; e.target.style.boxShadow = '0 0 0 2px rgba(0,212,170,0.1)'; }}
              onBlur={e => { e.target.style.borderColor = '#2a2a2a'; e.target.style.boxShadow = 'none'; }}
            />
            {pctChange && (
              <span
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono font-semibold"
                style={{ color: isUp ? '#00d4aa' : '#ff4757' }}
              >
                {isUp ? '+' : ''}{pctChange}%
              </span>
            )}
          </div>
        </div>

        {/* Target date */}
        <div>
          <label className="text-xs font-medium mb-1.5 block" style={{ color: '#666' }}>TARGET DATE</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#555' }} />
            <input
              type="date"
              value={targetDate}
              onChange={e => setTargetDate(e.target.value)}
              min={minDate.toISOString().split('T')[0]}
              max={maxDate.toISOString().split('T')[0]}
              required
              className="w-full pl-9 pr-3 py-2.5 rounded-md text-sm font-mono outline-none transition-all"
              style={{
                background: '#1a1a1a',
                border: '1px solid #2a2a2a',
                color: '#e8e8e8',
                colorScheme: 'dark',
              }}
              onFocus={e => { e.target.style.borderColor = '#00d4aa'; e.target.style.boxShadow = '0 0 0 2px rgba(0,212,170,0.1)'; }}
              onBlur={e => { e.target.style.borderColor = '#2a2a2a'; e.target.style.boxShadow = 'none'; }}
            />
          </div>
        </div>

        {/* Username */}
        <div>
          <label className="text-xs font-medium mb-1.5 block" style={{ color: '#666' }}>YOUR NAME <span style={{ color: '#444' }}>(optional)</span></label>
          <input
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="Anonymous"
            maxLength={30}
            className="w-full px-3 py-2.5 rounded-md text-sm outline-none transition-all"
            style={{
              background: '#1a1a1a',
              border: '1px solid #2a2a2a',
              color: '#e8e8e8',
            }}
            onFocus={e => { e.target.style.borderColor = '#00d4aa'; e.target.style.boxShadow = '0 0 0 2px rgba(0,212,170,0.1)'; }}
            onBlur={e => { e.target.style.borderColor = '#2a2a2a'; e.target.style.boxShadow = 'none'; }}
          />
        </div>

        <button
          type="submit"
          disabled={submitting || success}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-md text-sm font-semibold transition-all"
          style={{
            background: success
              ? 'rgba(0,212,170,0.15)'
              : 'linear-gradient(135deg, #00d4aa, #00a8ff)',
            color: success ? '#00d4aa' : '#000',
            border: success ? '1px solid rgba(0,212,170,0.4)' : 'none',
            opacity: submitting ? 0.7 : 1,
            cursor: submitting ? 'wait' : 'pointer',
          }}
        >
          {success ? (
            <>Prediction Submitted!</>
          ) : submitting ? (
            <>Submitting...</>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Submit to the Wall
            </>
          )}
        </button>

        <p className="text-center text-xs" style={{ color: '#444' }}>
          Predictions are public and tracked for accuracy scoring
        </p>
      </form>
    </div>
  );
}
