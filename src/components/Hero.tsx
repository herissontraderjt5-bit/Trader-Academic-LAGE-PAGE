import React, { useState } from 'react';
import { LeadFormData } from '../types';
import { useSiteConfig, ButtonIconType } from '../context/AdminConfigContext';
import { isTikTokInAppBrowser } from './InAppBrowserModal';
import {
  MessageSquare,
  Sparkles,
  Send,
  Phone,
  ExternalLink,
  TrendingUp,
  Award,
  ShieldCheck,
} from 'lucide-react';

interface HeroProps {
  onLeadCaptured?: (data: LeadFormData) => void;
}

const renderButtonIcon = (icon: ButtonIconType) => {
  switch (icon) {
    case 'sparkles':
      return <Sparkles className="w-6 h-6 animate-pulse" />;
    case 'send':
      return <Send className="w-6 h-6" />;
    case 'message':
      return <MessageSquare className="w-6 h-6 animate-pulse" />;
    case 'phone':
      return <Phone className="w-6 h-6" />;
    case 'trending':
      return <TrendingUp className="w-6 h-6" />;
    case 'award':
      return <Award className="w-6 h-6" />;
    case 'shield':
      return <ShieldCheck className="w-6 h-6" />;
    case 'external':
    default:
      return <ExternalLink className="w-6 h-6" />;
  }
};

export const Hero: React.FC<HeroProps> = () => {
  const { config, openAdmin, setPendingExternalLink } = useSiteConfig();
  const visibleButtons = config.buttons.filter((b) => b.enabled);
  const [secretClicks, setSecretClicks] = useState(0);

  const handlePhotoSecretTap = () => {
    const next = secretClicks + 1;
    if (next >= 5) {
      setSecretClicks(0);
      openAdmin();
    } else {
      setSecretClicks(next);
    }
  };

  return (
    <section className="relative min-h-[88vh] flex flex-col items-center justify-center pt-10 pb-16 md:pt-14 md:pb-24 overflow-hidden">
      {/* Trading Chart Background Image */}
      <div
        className="absolute inset-0 z-0 opacity-20 bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: 'url("/bg-chart.jpg")' }}
      ></div>

      {/* Subtle Candlestick & Trendline Chart SVG Overlay */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full z-0 opacity-25 pointer-events-none"
      >
        <defs>
          <linearGradient id="chartAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Subtle Horizontal Price Grid Lines */}
        <line x1="0" y1="120" x2="1440" y2="120" stroke="#334155" strokeWidth="1" strokeDasharray="6 6" />
        <line x1="0" y1="240" x2="1440" y2="240" stroke="#334155" strokeWidth="1" strokeDasharray="6 6" />
        <line x1="0" y1="360" x2="1440" y2="360" stroke="#334155" strokeWidth="1" strokeDasharray="6 6" />
        <line x1="0" y1="480" x2="1440" y2="480" stroke="#334155" strokeWidth="1" strokeDasharray="6 6" />
        {/* Area & Trend Line */}
        <path
          d="M0,490 L110,450 L210,470 L320,390 L430,415 L540,320 L650,350 L760,260 L880,295 L990,210 L1110,235 L1220,145 L1340,170 L1440,95 L1440,600 L0,600 Z"
          fill="url(#chartAreaGrad)"
        />
        <polyline
          fill="none"
          stroke="#10b981"
          strokeWidth="2.5"
          points="0,490 110,450 210,470 320,390 430,415 540,320 650,350 760,260 880,295 990,210 1110,235 1220,145 1340,170 1440,95"
        />
        {/* Representative Candlesticks */}
        <g strokeWidth="2">
          <line x1="160" y1="420" x2="160" y2="500" stroke="#10b981" />
          <rect x="152" y="438" width="16" height="42" fill="#10b981" rx="2" />
          <line x1="270" y1="380" x2="270" y2="465" stroke="#f43f5e" />
          <rect x="262" y="398" width="16" height="44" fill="#f43f5e" rx="2" />
          <line x1="380" y1="350" x2="380" y2="430" stroke="#10b981" />
          <rect x="372" y="368" width="16" height="42" fill="#10b981" rx="2" />
          <line x1="595" y1="295" x2="595" y2="375" stroke="#10b981" />
          <rect x="587" y="312" width="16" height="45" fill="#10b981" rx="2" />
          <line x1="705" y1="250" x2="705" y2="345" stroke="#f43f5e" />
          <rect x="697" y="270" width="16" height="50" fill="#f43f5e" rx="2" />
          <line x1="935" y1="205" x2="935" y2="295" stroke="#10b981" />
          <rect x="927" y="220" width="16" height="55" fill="#10b981" rx="2" />
          <line x1="1165" y1="140" x2="1165" y2="235" stroke="#10b981" />
          <rect x="1157" y="158" width="16" height="52" fill="#10b981" rx="2" />
          <line x1="1385" y1="85" x2="1385" y2="175" stroke="#10b981" />
          <rect x="1377" y="102" width="16" height="48" fill="#10b981" rx="2" />
        </g>
      </svg>

      {/* Dark Vignette for Text Contrast */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#070B12]/70 via-transparent to-[#070B12]/90 pointer-events-none"></div>

      {/* Ambient glowing orbs */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full blur-[160px] pointer-events-none z-0 opacity-20"
        style={{ backgroundColor: config.accentColor }}
      ></div>
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 w-full">
        {/* Main Title */}
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight drop-shadow-lg font-display">
            {config.brandName}
          </h1>
          <p className="text-base sm:text-xl font-medium text-slate-300 max-w-2xl mx-auto">
            {config.brandSubtitle}
          </p>
        </div>

        {/* Center Photo in the Middle */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative group" onClick={handlePhotoSecretTap}>
            <div
              className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden bg-slate-900 transition-transform duration-300 group-hover:scale-105 select-none"
              style={{
                border: `4px solid ${config.photoBorderColor}`,
                boxShadow: `0 0 40px ${config.photoBorderColor}44`,
              }}
            >
              <img
                src={config.photoUrl}
                alt={config.brandName}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Dynamic Action Buttons Grid */}
        {visibleButtons.length > 0 && (
          <div
            className={`pt-2 grid grid-cols-1 ${visibleButtons.length === 1
                ? 'max-w-md'
                : visibleButtons.length === 2
                  ? 'sm:grid-cols-2 max-w-2xl'
                  : 'sm:grid-cols-3 max-w-4xl'
              } gap-4 sm:gap-6 mx-auto w-full`}
          >
            {visibleButtons.map((btn) => (
              <a
                key={btn.id}
                href={btn.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (isTikTokInAppBrowser()) {
                    e.preventDefault();
                    setPendingExternalLink({ url: btn.url, label: btn.label });
                  }
                }}
                style={{
                  backgroundImage: `linear-gradient(to bottom right, ${btn.bgColor}, ${btn.bgGradientTo})`,
                  color: btn.textColor,
                  boxShadow: `0 0 22px ${btn.bgColor}55`,
                }}
                className="relative overflow-hidden group flex flex-col items-center justify-center gap-2 px-5 py-5 text-base sm:text-lg font-extrabold rounded-2xl transform hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-white/15 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                <div className="relative z-10 flex items-center gap-2">
                  {renderButtonIcon(btn.icon)}
                  <span>{btn.label}</span>
                </div>
                {btn.sublabel && (
                  <span className="relative z-10 text-xs font-bold bg-black/25 px-2.5 py-1 rounded uppercase tracking-wide">
                    {btn.sublabel}
                  </span>
                )}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
