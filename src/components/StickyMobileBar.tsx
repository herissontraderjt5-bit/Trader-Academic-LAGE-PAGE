import React from 'react';
import { BROKER_URL, TELEGRAM_GROUP_URL, WHATSAPP_COMMUNITY_URL } from '../types';
import { useSiteConfig } from '../context/AdminConfigContext';
import { MessageSquare, TrendingUp, Sparkles, Send, Settings } from 'lucide-react';

interface StickyMobileBarProps {
  onOpenModal?: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = () => {
  const { config, openAdmin } = useSiteConfig();

  const brokerBtn = config.buttons.find((b) => b.id === 'btn-broker') || config.buttons[0];
  const telegramBtn = config.buttons.find((b) => b.id === 'btn-telegram') || config.buttons[1];
  const whatsappBtn = config.buttons.find((b) => b.id === 'btn-whatsapp') || config.buttons[2];

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#070B12]/95 border-t border-slate-800/90 px-3 py-2.5 backdrop-blur-lg shadow-2xl flex items-center justify-between gap-2 h-14">
      <div className="flex flex-col min-w-0">
        <span className="text-[10px] text-amber-400 font-mono font-bold leading-tight truncate flex items-center gap-1">
          <TrendingUp className="w-3 h-3 text-amber-400 shrink-0" />
          {config.brandName}
        </span>
        <span className="text-xs font-bold text-white font-mono leading-tight truncate">
          Opere com Consistência
        </span>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <a
          href={brokerBtn?.url || BROKER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold text-xs shadow-md"
          aria-label="Cadastro Corretora HIOVE"
          title="Cadastro Corretora HIOVE"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>HIOVE</span>
        </a>

        <a
          href={telegramBtn?.url || TELEGRAM_GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg bg-[#229ED9]/20 border border-[#229ED9]/40 text-[#229ED9]"
          aria-label="Grupo Telegram"
          title="Grupo Telegram"
        >
          <Send className="w-3.5 h-3.5" />
        </a>

        <a
          href={whatsappBtn?.url || WHATSAPP_COMMUNITY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400"
          aria-label="Entrar na Comunidade WhatsApp"
          title="Entrar na Comunidade WhatsApp"
        >
          <MessageSquare className="w-3.5 h-3.5" />
        </a>

        <button
          type="button"
          onClick={openAdmin}
          className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-amber-300"
          aria-label="Configuração ADM"
          title="Configuração ADM"
        >
          <Settings className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
