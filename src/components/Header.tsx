import React from 'react';
import { useSiteConfig, ButtonIconType } from '../context/AdminConfigContext';
import { isTikTokInAppBrowser } from './InAppBrowserModal';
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
  const { config, openAdmin, setPendingExternalLink } = useSiteConfig();
  const visibleButtons = config.buttons.filter((b) => b.enabled);

  return (
    <header className="sticky top-0 z-40 bg-[#070B12]/95 backdrop-blur-md border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 gap-2">
          {/* Brand Wordmark & Photo */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={openAdmin}
              className="w-9 h-9 rounded-full overflow-hidden shadow-lg transition-transform hover:scale-105 active:scale-95 flex-shrink-0 cursor-pointer focus:outline-none"
              style={{ border: `2px solid ${config.photoBorderColor}` }}
              aria-label="Abrir login"
            >
              <img src={config.photoUrl} alt={config.brandName} className="w-full h-full object-cover" />
            </button>
            <a
              href="#"
              className="text-base sm:text-xl font-black tracking-tight text-white font-display flex items-center gap-1.5 truncate focus:outline-none"
            >
              <span className="truncate">{config.brandName}</span>
              <span
                className="inline-block w-2 h-2 rounded-full animate-pulse shrink-0"
                style={{ backgroundColor: config.accentColor }}
              ></span>
            </a>
          </div>

          {/* Dynamic Header Action Buttons synced with ADM */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {visibleButtons.slice(0, 4).map((btn) => (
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
