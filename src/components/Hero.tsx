import React, { useState, useEffect } from 'react';
import { TARGET_AFFILIATE_URL, BROKER_URL, TELEGRAM_GROUP_URL, WHATSAPP_COMMUNITY_URL, LeadFormData } from '../types';
import { Gift, MessageSquare, Bot, Sparkles, Send } from 'lucide-react';

interface HeroProps {
  onLeadCaptured?: (data: LeadFormData) => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 11, minutes: 42, seconds: 19 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden">
      {/* Background with low opacity chart */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.07] bg-center bg-cover bg-no-repeat mix-blend-luminosity"
        style={{ backgroundImage: 'url("/bg-chart.jpg")' }}
      ></div>
      
      {/* Ambient glowing orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none z-0"></div>
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10 w-full">
        
        {/* Main Title */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight drop-shadow-lg">
            CANDLEX-IA
          </h1>
          <p className="text-lg sm:text-2xl font-medium text-slate-300 max-w-2xl mx-auto">
            O Robô com Inteligência Artificial Especializado em Opções Binárias
          </p>
        </div>

        {/* Real-time Urgency Countdown */}
        <div className="inline-flex flex-wrap items-center justify-center gap-3 p-3 px-5 sm:px-7 rounded-2xl bg-gradient-to-r from-slate-900/90 via-amber-950/40 to-slate-900/90 border border-amber-500/40 shadow-xl shadow-amber-950/20 text-center mx-auto">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-300 uppercase">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
            <span>VAGAS PROMOCIONAIS · ENCERRANDO EM:</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-amber-400 font-black text-sm">
            <span className="bg-slate-950 px-2 py-1 rounded border border-amber-400/40 shadow-inner">
              {String(timeLeft.hours).padStart(2, '0')}h
            </span>
            <span className="text-amber-400 font-bold">:</span>
            <span className="bg-slate-950 px-2 py-1 rounded border border-amber-400/40 shadow-inner">
              {String(timeLeft.minutes).padStart(2, '0')}m
            </span>
            <span className="text-amber-400 font-bold">:</span>
            <span className="bg-slate-950 px-2 py-1 rounded border border-amber-400/40 shadow-inner">
              {String(timeLeft.seconds).padStart(2, '0')}s
            </span>
          </div>
        </div>

        {/* 24 Hours Free Highlight (Very Prominent) */}
        <div className="inline-block p-[2px] rounded-3xl bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-500 animate-pulse shadow-[0_0_40px_rgba(245,158,11,0.3)]">
          <div className="bg-[#070B12] rounded-3xl px-8 py-5 flex items-center gap-4">
            <Gift className="w-10 h-10 text-amber-400 shrink-0" />
            <div className="text-left">
              <h2 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300">
                TESTE 24 HORAS GRÁTIS
              </h2>
              <p className="text-sm sm:text-base text-slate-300 font-medium">
                Libere seu acesso sem custo para comprovar a assertividade!
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons Grid */}
        <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto w-full">
          {/* CandleX-IA Access */}
          <a
            href={TARGET_AFFILIATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden group flex flex-col items-center justify-center gap-2 px-5 py-5 text-base sm:text-lg font-black text-slate-950 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:shadow-[0_0_40px_rgba(245,158,11,0.6)] transform hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            <div className="relative z-10 flex items-center gap-2">
              <Bot className="w-6 h-6 animate-bounce" style={{ animationDuration: '2s' }} />
              <span>Acessar CandleX-IA</span>
            </div>
            <span className="relative z-10 text-xs font-bold bg-black/20 px-2.5 py-1 rounded text-amber-100 uppercase tracking-wide">
              Teste 24 Horas Grátis
            </span>
          </a>

          {/* Broker Button */}
          <a
            href={BROKER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden group flex flex-col items-center justify-center gap-2 px-5 py-5 text-base sm:text-lg font-black text-white bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-2xl shadow-[0_0_20px_rgba(192,38,211,0.4)] hover:shadow-[0_0_40px_rgba(192,38,211,0.6)] transform hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            <div className="relative z-10 flex items-center gap-2">
              <Sparkles className="w-6 h-6 animate-pulse" />
              <span>Cadastro HIOVE</span>
            </div>
            <span className="relative z-10 text-xs font-bold bg-black/20 px-2.5 py-1 rounded text-fuchsia-100 uppercase tracking-wide">
              Corretora Oficial
            </span>
          </a>

          {/* Telegram Group Button */}
          <a
            href={TELEGRAM_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden group flex flex-col items-center justify-center gap-2 px-5 py-5 text-base sm:text-lg font-bold text-white bg-gradient-to-br from-[#229ED9] to-[#1c84b5] rounded-2xl shadow-[0_0_20px_rgba(34,158,217,0.4)] hover:shadow-[0_0_40px_rgba(34,158,217,0.6)] transform hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            <div className="relative z-10 flex items-center gap-2">
              <Send className="w-6 h-6 group-hover:animate-ping" style={{ animationDuration: '3s' }} />
              <span>Grupo Telegram</span>
            </div>
            <span className="relative z-10 text-xs text-[#bce2f5] uppercase tracking-wide bg-black/20 px-2.5 py-1 rounded">
              Sinais VIP
            </span>
          </a>

          {/* WhatsApp Community Button */}
          <a
            href={WHATSAPP_COMMUNITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden group flex flex-col items-center justify-center gap-2 px-5 py-5 text-base sm:text-lg font-bold text-white bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_40px_rgba(34,197,94,0.6)] transform hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            <div className="relative z-10 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 animate-pulse" />
              <span>Comunidade WhatsApp</span>
            </div>
            <span className="relative z-10 text-xs text-green-100 uppercase tracking-wide bg-black/20 px-2.5 py-1 rounded">
              Grupo Oficial VIP
            </span>
          </a>
        </div>

      </div>
    </section>
  );
};
