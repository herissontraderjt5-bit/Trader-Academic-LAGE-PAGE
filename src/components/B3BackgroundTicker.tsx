import React from 'react';
import { useSiteConfig } from '../context/AdminConfigContext';

interface QuoteItem {
  symbol: string;
  price: string;
  change: string;
  positive: boolean;
}

const B3_QUOTES: QuoteItem[] = [
  { symbol: 'IBOV', price: '128.450', change: '+1,24%', positive: true },
  { symbol: 'WINZ26', price: '129.180', change: '+1,42%', positive: true },
  { symbol: 'WDOZ26', price: '5.482,50', change: '-0,64%', positive: false },
  { symbol: 'PETR4', price: 'R$ 38,94', change: '+2,18%', positive: true },
  { symbol: 'VALE3', price: 'R$ 62,35', change: '-0,48%', positive: false },
  { symbol: 'ITUB4', price: 'R$ 35,22', change: '+0,91%', positive: true },
  { symbol: 'BBAS3', price: 'R$ 28,76', change: '+1,65%', positive: true },
  { symbol: 'WEGE3', price: 'R$ 54,12', change: '+3,04%', positive: true },
  { symbol: 'B3SA3', price: 'R$ 11,48', change: '+1,15%', positive: true },
  { symbol: 'ABEV3', price: 'R$ 12,84', change: '-0,31%', positive: false },
  { symbol: 'EUR/USD', price: '1.0846', change: '+0,28%', positive: true },
  { symbol: 'BTC/USD', price: '$ 96.480', change: '+2,85%', positive: true },
  { symbol: 'USD/BRL', price: '5,4810', change: '-0,58%', positive: false },
];

export const B3BackgroundTicker: React.FC = () => {
  const { config } = useSiteConfig();

  if (!config.showB3Ticker) return null;

  const repeated = [...B3_QUOTES, ...B3_QUOTES];

  return (
    <div className="w-full bg-gradient-to-r from-[#05080F] via-[#0B1220] to-[#05080F] border-b border-amber-500/40 shadow-[0_4px_24px_rgba(245,158,11,0.14)] py-2.5 overflow-hidden z-50 relative flex items-center">
      {/* Live B3 Badge */}
      <div className="shrink-0 z-10 bg-[#05080F] pl-3 pr-3 sm:pl-5 sm:pr-4 border-r border-slate-800 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
        <span className="text-[11px] sm:text-xs font-mono font-black tracking-wider text-amber-400 uppercase">
          B3 · AO VIVO
        </span>
      </div>

      {/* Single Row Marquee */}
      <div className="flex-1 overflow-hidden select-none">
        <div className="animate-b3-left flex items-center">
          {repeated.map((q, idx) => (
            <div
              key={`${q.symbol}-${idx}`}
              className="inline-flex items-center gap-2.5 px-4 sm:px-5 font-mono-nums text-xs sm:text-sm whitespace-nowrap border-r border-slate-800/80"
            >
              <span className="font-black text-amber-300 tracking-wide">{q.symbol}</span>
              <span className="text-white font-semibold">{q.price}</span>
              <span
                className={`font-extrabold px-1.5 py-0.5 rounded text-[11px] sm:text-xs ${
                  q.positive
                    ? 'text-emerald-400 bg-emerald-500/15'
                    : 'text-rose-400 bg-rose-500/15'
                }`}
              >
                {q.positive ? '▲' : '▼'} {q.change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
