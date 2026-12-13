import React from 'react';
import { BROKER_URL, TELEGRAM_GROUP_URL, WHATSAPP_COMMUNITY_URL } from '../types';
import { useSiteConfig } from '../context/AdminConfigContext';
import { Send, MessageSquare, Sparkles, Settings } from 'lucide-react';

interface HeaderProps {
  onOpenLeadModal?: () => void;
}

export const Header: React.FC<HeaderProps> = () => {
  const { config, openAdmin } = useSiteConfig();

  const brokerBtn = config.buttons.find((b) => b.id === 'btn-broker') || config.buttons[0];
  const telegramBtn = config.buttons.find((b) => b.id === 'btn-telegram') || config.buttons[1];
  const whatsappBtn = config.buttons.find((b) => b.id === 'btn-whatsapp') || config.buttons[2];

  return (
    <header className="sticky top-0 z-40 bg-[#070B12]/95 backdrop-blur-md border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Brand Wordmark & Photo */}
          <a
            href="#"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded"
          >
            <div
              className="w-9 h-9 rounded-full overflow-hidden shadow-lg transition-all flex-shrink-0"
              style={{ border: `2px solid ${config.photoBorderColor}` }}
            >
              <img src={config.photoUrl} alt={config.brandName} className="w-full h-full object-cover" />
            </div>
            <span className="text-base sm:text-xl font-black tracking-tight text-white font-display flex items-center gap-1.5 truncate max-w-[170px] sm:max-w-none">
              {config.brandName}
              <span
                className="inline-block w-2 h-2 rounded-full animate-pulse shrink-0"
                style={{ backgroundColor: config.accentColor }}
              ></span>
            </span>
          </a>

          {/* High-Converting Landing Page Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Broker Link */}
            <a
              href={brokerBtn?.url || BROKER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-fuchsia-400 bg-fuchsia-500/10 hover:bg-fuchsia-500/20 border border-fuchsia-500/30 rounded-lg transition-all"
              title={brokerBtn?.label || 'Cadastro Corretora HIOVE'}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">{brokerBtn?.label || 'Corretora HIOVE'}</span>
              <span className="lg:hidden hidden sm:inline">HIOVE</span>
            </a>

            {/* Telegram VIP Link */}
            <a
              href={telegramBtn?.url || TELEGRAM_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#229ED9] bg-[#229ED9]/10 hover:bg-[#229ED9]/20 border border-[#229ED9]/30 rounded-lg transition-all"
              title={telegramBtn?.label || 'Grupo Telegram VIP'}
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{telegramBtn?.label || 'Telegram VIP'}</span>
            </a>

            {/* WhatsApp Community Link */}
            <a
              href={whatsappBtn?.url || WHATSAPP_COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-green-500 hover:from-emerald-300 hover:to-green-400 rounded-lg shadow-md shadow-emerald-500/20 transition-all whitespace-nowrap"
              title={whatsappBtn?.label || 'Comunidade WhatsApp'}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{whatsappBtn?.label || 'Comunidade WhatsApp'}</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>

            {/* ADM Config Button */}
            <button
              type="button"
              onClick={openAdmin}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-bold text-amber-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-400/50 rounded-lg transition-all cursor-pointer"
              title="Configuração ADM"
            >
              <Settings className="w-3.5 h-3.5" />
              <span className="hidden md:inline">ADM</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
