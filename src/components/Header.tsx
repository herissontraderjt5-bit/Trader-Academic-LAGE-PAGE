import React from 'react';
import { useSiteConfig, ButtonIconType } from '../context/AdminConfigContext';
import {
  Send,
  MessageSquare,
  Sparkles,
  Phone,
  TrendingUp,
  Award,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';

interface HeaderProps {
  onOpenLeadModal?: () => void;
}

const renderSmallIcon = (icon: ButtonIconType) => {
  switch (icon) {
    case 'sparkles':
      return <Sparkles className="w-3.5 h-3.5 shrink-0" />;
    case 'send':
      return <Send className="w-3.5 h-3.5 shrink-0" />;
    case 'message':
      return <MessageSquare className="w-3.5 h-3.5 shrink-0" />;
    case 'phone':
      return <Phone className="w-3.5 h-3.5 shrink-0" />;
    case 'trending':
      return <TrendingUp className="w-3.5 h-3.5 shrink-0" />;
    case 'award':
      return <Award className="w-3.5 h-3.5 shrink-0" />;
    case 'shield':
      return <ShieldCheck className="w-3.5 h-3.5 shrink-0" />;
    case 'external':
    default:
      return <ExternalLink className="w-3.5 h-3.5 shrink-0" />;
  }
};

export const Header: React.FC<HeaderProps> = () => {
  const { config } = useSiteConfig();
  const visibleButtons = config.buttons.filter((b) => b.enabled);

  return (
    <header className="sticky top-0 z-40 bg-[#070B12]/95 backdrop-blur-md border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 gap-2">
          {/* Brand Wordmark & Photo */}
          <a
            href="#"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded min-w-0"
          >
            <div
              className="w-9 h-9 rounded-full overflow-hidden shadow-lg transition-all flex-shrink-0"
              style={{ border: `2px solid ${config.photoBorderColor}` }}
            >
              <img src={config.photoUrl} alt={config.brandName} className="w-full h-full object-cover" />
            </div>
            <span className="text-base sm:text-xl font-black tracking-tight text-white font-display flex items-center gap-1.5 truncate">
              {config.brandName}
              <span
                className="inline-block w-2 h-2 rounded-full animate-pulse shrink-0"
                style={{ backgroundColor: config.accentColor }}
              ></span>
            </span>
          </a>

          {/* Dynamic Header Action Buttons synced with ADM */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {visibleButtons.slice(0, 4).map((btn) => (
              <a
                key={btn.id}
                href={btn.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundImage: `linear-gradient(to right, ${btn.bgColor}, ${btn.bgGradientTo})`,
                  color: btn.textColor,
                  boxShadow: `0 2px 12px ${btn.bgColor}40`,
                }}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs font-bold rounded-lg hover:brightness-110 active:scale-95 transition-all whitespace-nowrap"
                title={btn.label}
              >
                {renderSmallIcon(btn.icon)}
                <span className="hidden md:inline">{btn.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};
