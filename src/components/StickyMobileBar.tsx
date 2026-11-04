import React from 'react';
import { TARGET_AFFILIATE_URL, BROKER_URL, TELEGRAM_GROUP_URL, WHATSAPP_COMMUNITY_URL } from '../types';
import { ArrowRight, MessageSquare, Bot, Sparkles, Send } from 'lucide-react';

interface StickyMobileBarProps {
  onOpenModal?: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ onOpenModal }) => {
  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#070B12]/95 border-t border-slate-800/90 px-3 py-2.5 backdrop-blur-lg shadow-2xl flex items-center justify-between gap-2 h-14">
      <div className="flex flex-col min-w-0">
        <span className="text-[10px] text-amber-400 font-mono font-bold leading-tight truncate flex items-center gap-1">
          <Bot className="w-3 h-3 text-amber-400 shrink-0" />
          CandleX-IA · Teste 24 Horas
        </span>
        <span className="text-xs font-bold text-white font-mono leading-tight truncate">
          Comprove na HIOVE
        </span>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <a
          href={BROKER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg bg-violet-600/20 border border-violet-500/40 text-violet-300"
          aria-label="Cadastro Corretora HIOVE"
          title="Cadastro Corretora HIOVE"
        >
          <Sparkles className="w-3.5 h-3.5" />
        </a>

        <a
          href={TELEGRAM_GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg bg-[#229ED9]/20 border border-[#229ED9]/40 text-[#229ED9]"
          aria-label="Grupo Telegram"
          title="Grupo Telegram"
        >
          <Send className="w-3.5 h-3.5" />
        </a>

        <a
          href={WHATSAPP_COMMUNITY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400"
          aria-label="Entrar na Comunidade WhatsApp"
          title="Entrar na Comunidade WhatsApp"
        >
          <MessageSquare className="w-3.5 h-3.5" />
        </a>

        <a
          href={TARGET_AFFILIATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-2 bg-amber-400 text-slate-950 font-bold text-xs rounded-lg shadow-md active:scale-95 transition-all whitespace-nowrap"
        >
          <span>Acessar</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
