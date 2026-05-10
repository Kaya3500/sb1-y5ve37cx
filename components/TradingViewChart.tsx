'use client';

import { useEffect, useRef, useState } from 'react';
import { TrendingUp, TrendingDown, ChartBar as BarChart2 } from 'lucide-react';

const ASSETS = [
  { symbol: 'NVDA', name: 'Nvidia Corp', price: '131.50', change: '+4.82', pct: '+3.80%', up: true, tvSymbol: 'NASDAQ:NVDA' },
  { symbol: 'GOLD', name: 'Gold Spot', price: '3,320.40', change: '+18.20', pct: '+0.55%', up: true, tvSymbol: 'OANDA:XAUUSD' },
];

type Asset = typeof ASSETS[number];

interface TradingViewChartProps {
  onAssetChange: (symbol: string) => void;
}

export default function TradingViewChart({ onAssetChange }: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptRef = useRef<HTMLScriptElement | null>(null);
  const [activeAsset, setActiveAsset] = useState<Asset>(ASSETS[0]);
  const [interval, setInterval] = useState('D');

  const INTERVALS = ['1H', '4H', 'D', 'W'];

  useEffect(() => {
    if (!containerRef.current) return;

    // Remove old widget
    if (scriptRef.current) {
      scriptRef.current.remove();
      scriptRef.current = null;
    }
    const widgetDiv = containerRef.current.querySelector('.tradingview-widget-container__widget');
    if (widgetDiv) widgetDiv.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;

    const tvInterval = interval === '1H' ? '60' : interval === '4H' ? '240' : interval === 'D' ? 'D' : 'W';

    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol: activeAsset.tvSymbol,
      interval: tvInterval,
      timezone: 'America/New_York',
      theme: 'dark',
      style: '1',
      locale: 'en',
      backgroundColor: '#0f0f0f',
      gridColor: 'rgba(255,255,255,0.04)',
      hide_top_toolbar: false,
      hide_legend: false,
      save_image: false,
      calendar: false,
      hide_volume: false,
      support_host: 'https://www.tradingview.com',
    });

    const widgetContainer = containerRef.current.querySelector('.tradingview-widget-container__widget');
    if (widgetContainer) {
      widgetContainer.appendChild(script);
      scriptRef.current = script;
    }
  }, [activeAsset, interval]);

  const handleAssetChange = (asset: Asset) => {
    setActiveAsset(asset);
    onAssetChange(asset.symbol);
  };

  return (
    <div className="card-terminal overflow-hidden">
      {/* Chart header */}
      <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: '#1e1e1e' }}>
        <div className="flex items-center gap-3">
          {ASSETS.map((asset) => (
            <button
              key={asset.symbol}
              onClick={() => handleAssetChange(asset)}
              className="flex items-center gap-2.5 px-3 py-2 rounded-md transition-all"
              style={{
                background: activeAsset.symbol === asset.symbol ? 'rgba(0, 212, 170, 0.1)' : 'transparent',
                border: activeAsset.symbol === asset.symbol ? '1px solid rgba(0, 212, 170, 0.3)' : '1px solid transparent',
              }}
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold" style={{ color: '#e8e8e8', fontFamily: 'monospace' }}>{asset.symbol}</span>
                  <span className="text-xs font-mono font-semibold" style={{ color: asset.up ? '#00d4aa' : '#ff4757' }}>
                    {asset.pct}
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-xs" style={{ color: '#777', fontSize: '10px' }}>{asset.name}</span>
                </div>
              </div>
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold font-mono" style={{ color: '#e8e8e8' }}>${asset.price}</div>
                <div className="text-xs font-mono" style={{ color: asset.up ? '#00d4aa' : '#ff4757', fontSize: '10px' }}>
                  {asset.up ? '+' : ''}{asset.change}
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          {INTERVALS.map((iv) => (
            <button
              key={iv}
              onClick={() => setInterval(iv)}
              className="px-2.5 py-1 rounded text-xs font-medium font-mono transition-all"
              style={{
                background: interval === iv ? '#1e1e1e' : 'transparent',
                color: interval === iv ? '#00d4aa' : '#555',
                border: interval === iv ? '1px solid #2a2a2a' : '1px solid transparent',
              }}
            >
              {iv}
            </button>
          ))}
          <div className="ml-2 pl-2 border-l" style={{ borderColor: '#1e1e1e' }}>
            <BarChart2 className="w-4 h-4" style={{ color: '#444' }} />
          </div>
        </div>
      </div>

      {/* TradingView widget */}
      <div style={{ height: '460px' }} ref={containerRef}>
        <div className="tradingview-widget-container" style={{ height: '100%', width: '100%' }}>
          <div className="tradingview-widget-container__widget" style={{ height: '100%', width: '100%' }} />
        </div>
      </div>
    </div>
  );
}
