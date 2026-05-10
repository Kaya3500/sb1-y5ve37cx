'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import TradingViewChart from '@/components/TradingViewChart';
import PredictionForm from '@/components/PredictionForm';
import PredictionWall from '@/components/PredictionWall';
import Leaderboard from '@/components/Leaderboard';
import PremiumWall from '@/components/PremiumWall';
import { ChartBar as BarChart2, Users, Trophy, Brain, TrendingUp, Activity } from 'lucide-react';

const STATS = [
  { label: 'Active Predictors', value: '2,847', change: '+124 today', up: true, icon: Users },
  { label: 'Predictions Today', value: '1,293', change: '+18% vs avg', up: true, icon: TrendingUp },
  { label: 'Avg Accuracy', value: '73.4%', change: '-1.2% this week', up: false, icon: Activity },
  { label: 'AI Oracle Score', value: '91.2%', change: 'Last 30 days', up: true, icon: Brain },
];

export default function Home() {
  const [selectedAsset, setSelectedAsset] = useState('NVDA');
  const [refreshWall, setRefreshWall] = useState(0);

  const handlePredictionSubmitted = () => {
    setRefreshWall(n => n + 1);
  };

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      <Navbar />

      {/* Top padding for fixed navbar (nav ~88px) */}
      <div style={{ paddingTop: '88px' }}>

        {/* Stats bar */}
        <div className="border-b" style={{ borderColor: '#141414', background: '#0d0d0d' }}>
          <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-3">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-md"
                    style={{ background: '#111', border: '1px solid #1a1a1a' }}
                  >
                    <div className="p-1.5 rounded-md" style={{ background: '#1a1a1a' }}>
                      <Icon className="w-3.5 h-3.5" style={{ color: '#555' }} />
                    </div>
                    <div>
                      <div className="text-base font-bold font-mono leading-none" style={{ color: '#e8e8e8' }}>{stat.value}</div>
                      <div className="text-xs mt-0.5" style={{ color: '#555' }}>{stat.label}</div>
                    </div>
                    <div className="ml-auto text-right hidden sm:block">
                      <span className="text-xs font-mono" style={{ color: stat.up ? '#00d4aa' : '#ff4757' }}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-6">

          {/* Section label */}
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 className="w-4 h-4" style={{ color: '#00d4aa' }} />
            <h1 className="text-sm font-semibold" style={{ color: '#e8e8e8' }}>Live Market Dashboard</h1>
            <span className="text-xs" style={{ color: '#333' }}>—</span>
            <span className="text-xs" style={{ color: '#555' }}>US Stocks & Commodities</span>
          </div>

          {/* Main grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

            {/* Left: Chart + Form */}
            <div className="xl:col-span-2 space-y-4">
              <TradingViewChart onAssetChange={setSelectedAsset} />
              <PredictionForm
                selectedAsset={selectedAsset}
                onPredictionSubmitted={handlePredictionSubmitted}
              />
            </div>

            {/* Right: Wall + Premium */}
            <div className="space-y-4">
              <PredictionWall refreshTrigger={refreshWall} />
              <PremiumWall />
            </div>
          </div>

          {/* Leaderboard — full width below */}
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-4 h-4" style={{ color: '#ffd700' }} />
              <h2 className="text-sm font-semibold" style={{ color: '#e8e8e8' }}>Prediction Leaderboard</h2>
              <span className="text-xs" style={{ color: '#333' }}>—</span>
              <span className="text-xs" style={{ color: '#555' }}>Ranked by accuracy score</span>
            </div>
            <Leaderboard />
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderColor: '#141414' }}>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #00d4aa, #00a8ff)' }}>
                <Activity className="w-3 h-3 text-black" />
              </div>
              <span className="text-xs font-semibold" style={{ color: '#555' }}>OracleMarkets</span>
            </div>
            <p className="text-xs text-center" style={{ color: '#333' }}>
              For entertainment and educational purposes only. Not financial advice.
            </p>
            <div className="flex items-center gap-3">
              {['Terms', 'Privacy', 'Contact'].map(item => (
                <span key={item} className="text-xs cursor-pointer hover:text-gray-400 transition-colors" style={{ color: '#444' }}>
                  {item}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
