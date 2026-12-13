import React from 'react';
import { useSiteConfig } from '../context/AdminConfigContext';
import { ShieldCheck, Zap, Lock, TrendingUp, MessageSquare, Send, Sparkles, ExternalLink } from 'lucide-react';

export const FinalCta: React.FC = () => {
  const { config } = useSiteConfig();
  const visibleButtons = config.buttons.filter((b) => b.enabled);

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-b from-[#070B12]/90 via-slate-950/95 to-[#05080E] border-t border-slate-800">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/15 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
        {/* Subtle Eyebrow */}
        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-amber-400 font-mono">
          <TrendingUp className="w-4 h-4 text-amber-400" />
          <span>{config.brandName} · COMUNIDADE & OPERAÇÕES</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span>ACESSO AO GRUPO VIP LIBERADO</span>
        </div>

        {/* Powerful Headline */}
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display max-w-3xl mx-auto leading-tight">
          Opere com método, gestão e consistência junto ao{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-300 to-yellow-300">
            {config.brandName}
          </span>.
        </h2>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Crie sua conta na corretora oficial, entre no grupo VIP do Telegram e participe da comunidade oficial no WhatsApp para acompanhar análises, confluências e resultados reais.
        </p>

        {/* Dynamic CTA Buttons */}
        {visibleButtons.length > 0 && (
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            {visibleButtons.map((btn) => (
              <a
                key={btn.id}
                href={btn.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundImage: `linear-gradient(to right, ${btn.bgColor}, ${btn.bgGradientTo})`,
                  color: btn.textColor,
                  boxShadow: `0 10px 25px ${btn.bgColor}40`,
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 text-base font-extrabold rounded-2xl transform hover:-translate-y-1 active:translate-y-0 transition-all text-center whitespace-nowrap"
              >
                {btn.icon === 'sparkles' && <Sparkles className="w-5 h-5" />}
                {btn.icon === 'send' && <Send className="w-5 h-5" />}
                {btn.icon === 'message' && <MessageSquare className="w-5 h-5" />}
                {btn.icon !== 'sparkles' && btn.icon !== 'send' && btn.icon !== 'message' && (
                  <ExternalLink className="w-5 h-5" />
                )}
                <span>{btn.label}</span>
              </a>
            ))}
          </div>
        )}

        {/* Guarantee and security badges */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Gestão de Risco Profissional</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-400" />
            <span>Ambiente 100% Seguro e Criptografado</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Acesso Imediato aos Canais Oficiais</span>
          </div>
        </div>
      </div>
    </section>
  );
};
