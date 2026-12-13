import React from 'react';
import { useSiteConfig } from '../context/AdminConfigContext';

interface QuoteItem {
  symbol: string;
  price: string;
  change: string;
  positive: boolean;
}

const B3_QUOTES_ROW_1: QuoteItem[] = [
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
];

const B3_QUOTES_ROW_2: QuoteItem[] = [
  { symbol: 'EUR/USD', price: '1.0846', change: '+0,28%', positive: true },
  { symbol: 'GBP/USD', price: '1.2694', change: '+0,41%', positive: true },
  { symbol: 'USD/JPY', price: '153.42', change: '-0,19%', positive: false },
  { symbol: 'BTC/USD', price: '$ 96.480', change: '+2,85%', positive: true },
  { symbol: 'ETH/USD', price: '$ 3.412', change: '+1,92%', positive: true },
  { symbol: 'MGLU3', price: 'R$ 9,85', change: '-1,12%', positive: false },
  { symbol: 'BBDC4', price: 'R$ 14,62', change: '+0,76%', positive: true },
  { symbol: 'RENT3', price: 'R$ 41,20', change: '-0,54%', positive: false },
  { symbol: 'SUZB3', price: 'R$ 58,90', change: '+1,33%', positive: true },
  { symbol: 'PRIO3', price: 'R$ 44,15', change: '+2,07%', positive: true },
];

const B3_QUOTES_ROW_3: QuoteItem[] = [
  { symbol: 'SP500', price: '6.012,40', change: '+0,74%', positive: true },
  { symbol: 'NASDAQ', price: '21.145,80', change: '+1,18%', positive: true },
  { symbol: 'OURO', price: '$ 2.685,20', change: '+0,52%', positive: true },
  { symbol: 'USD/BRL', price: '5,4810', change: '-0,58%', positive: false },
  { symbol: 'IFIX', price: '3.298,10', change: '+0,31%', positive: true },
  { symbol: 'ELET3', price: 'R$ 39,40', change: '+1,45%', positive: true },
  { symbol: 'RDOR3', price: 'R$ 29,88', change: '-0,27%', positive: false },
  { symbol: 'ITSA4', price: 'R$ 10,14', change: '+0,89%', positive: true },
  { symbol: 'GGBR4', price: 'R$ 19,72', change: '+1,64%', positive: true },
  { symbol: 'RADL3', price: 'R$ 24,55', change: '-0,40%', positive: false },
];

const QuoteStrip: React.FC<{ items: QuoteItem[]; directionClass: string }> = ({ items, directionClass }) => {
  const repeated = [...items, ...items];
  return (
    <div className="w-full overflow-hidden select-none">
      <div className={directionClass}>
        {repeated.map((q, idx) => (
          <div
            key={`${q.symbol}-${idx}`}
            className="inline-flex items-center gap-2.5 px-5 py-2 mx-1.5 rounded-lg bg-slate-900/50 border border-slate-800/60 font-mono-nums text-xs sm:text-sm whitespace-nowrap"
          >
            <span className="font-bold text-slate-200 tracking-wide">{q.symbol}</span>
            <span className="text-slate-400">{q.price}</span>
            <span
              className={`font-bold flex items-center gap-0.5 ${
                q.positive ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              <span>{q.positive ? '▲' : '▼'}</span>
              <span>{q.change}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const B3BackgroundTicker: React.FC = () => {
  const { config } = useSiteConfig();

  if (!config.showB3Ticker) return null;

  return (
    <>
      {/* Top Crisp B3 Live Strip */}
      <div className="w-full bg-[#05080F]/95 border-b border-slate-800/80 py-1.5 overflow-hidden z-30 relative">
        <div className="animate-b3-left flex items-center">
          {[...B3_QUOTES_ROW_1, ...B3_QUOTES_ROW_1].map((q, idx) => (
            <div
              key={`top-${q.symbol}-${idx}`}
              className="inline-flex items-center gap-2 px-4 font-mono-nums text-[11px] sm:text-xs whitespace-nowrap border-r border-slate-800/70"
            >
              <span className="font-bold text-amber-300">{q.symbol}</span>
              <span className="text-slate-300">{q.price}</span>
              <span className={q.positive ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>
                {q.positive ? '▲' : '▼'} {q.change}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Multi-row B3 Wall in the Fixed Background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex flex-col justify-between py-20 opacity-[0.16]"
      >
        <QuoteStrip items={B3_QUOTES_ROW_1} directionClass="animate-b3-left" />
        <QuoteStrip items={B3_QUOTES_ROW_2} directionClass="animate-b3-right" />
        <QuoteStrip items={B3_QUOTES_ROW_3} directionClass="animate-b3-left-slow" />
        <QuoteStrip items={B3_QUOTES_ROW_2} directionClass="animate-b3-left" />
        <QuoteStrip items={B3_QUOTES_ROW_1} directionClass="animate-b3-right" />
      </div>
    </>
  );
};
