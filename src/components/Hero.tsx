import React from 'react';
import { LeadFormData } from '../types';
import { useSiteConfig, ButtonIconType } from '../context/AdminConfigContext';
import {
  MessageSquare,
  Sparkles,
  Send,
  Phone,
  ExternalLink,
  TrendingUp,
  Award,
  ShieldCheck,
  Camera,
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
  const { config, openAdmin } = useSiteConfig();
  const visibleButtons = config.buttons.filter((b) => b.enabled);

  return (
    <section className="relative min-h-[88vh] flex flex-col items-center justify-center pt-10 pb-16 md:pt-14 md:pb-24 overflow-hidden">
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

        {/* Center Photo in the Middle with Quick ADM Edit Trigger */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative group">
            <div
              className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden bg-slate-900 transition-transform duration-300 group-hover:scale-105"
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

            <button
              type="button"
              onClick={openAdmin}
              title="Alterar Foto (Configuração ADM)"
              className="absolute bottom-1 right-1 p-2.5 rounded-full bg-slate-950/90 hover:bg-amber-400 text-amber-400 hover:text-slate-950 border border-amber-400/50 shadow-lg transition-all cursor-pointer"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Action Buttons Grid */}
        {visibleButtons.length > 0 && (
          <div
            className={`pt-2 grid grid-cols-1 ${
              visibleButtons.length === 1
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
