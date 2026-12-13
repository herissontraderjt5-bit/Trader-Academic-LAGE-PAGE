import React from 'react';
import { TARGET_AFFILIATE_URL, BROKER_URL, TELEGRAM_GROUP_URL, WHATSAPP_COMMUNITY_URL, WHATSAPP_URL, WHATSAPP_DISPLAY } from '../types';
import { useSiteConfig } from '../context/AdminConfigContext';
import { Shield, ExternalLink, Send, Phone, Bot, MessageSquare, Sparkles, Settings } from 'lucide-react';

export const Footer: React.FC = () => {
  const { config, openAdmin } = useSiteConfig();

  return (
    <footer className="bg-[#05080E] border-t border-slate-800/80 pt-12 pb-20 sm:pb-12 text-xs text-slate-400 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full overflow-hidden border border-amber-500/40 flex items-center justify-center">
                <img src={config.photoUrl} alt={config.brandName} className="w-full h-full object-cover" />
              </div>
              <span className="text-lg font-black text-white font-display">
                {config.brandName}
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              Tecnologia de Inteligência Artificial preditiva para Opções Binárias e Mentoria Profissional. Formando operadores disciplinados através de leitura institucional de velas, retração de M5, padrões de OTC e Certificado Oficial de Conclusão de 120 horas.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-[11px]">
              <a 
                href={BROKER_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-fuchsia-400 hover:underline font-semibold"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Corretora Oficial HIOVE</span>
              </a>
              <a 
                href={WHATSAPP_COMMUNITY_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-emerald-400 hover:underline font-semibold"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Comunidade WhatsApp</span>
              </a>
              <a 
                href={TELEGRAM_GROUP_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#229ED9] hover:underline"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Telegram VIP Oficial</span>
              </a>
              <a 
                href={WHATSAPP_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 hover:underline font-mono"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Suporte: {WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Nav Links */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
              Navegação
            </h4>
            <ul className="space-y-1.5">
              <li>
                <a href="#candlex-ia" className="hover:text-amber-400 transition-colors flex items-center gap-1">
                  <span>Robô CandleX-IA</span>
                </a>
              </li>
              <li>
                <a href="#metodologia" className="hover:text-emerald-400 transition-colors">
                  Estratégias de Opções Binárias
                </a>
              </li>
              <li>
                <a href="#certificado" className="hover:text-amber-400 transition-colors">
                  Certificado Oficial (120h)
                </a>
              </li>
              <li>
                <a href="#simulador" className="hover:text-emerald-400 transition-colors">
                  Simulador de Gestão de Banca
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-emerald-400 transition-colors">
                  Depoimentos de Alunos
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Access */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
              Acesso Oficial
            </h4>
            <div className="space-y-2">
              <a
                href={TARGET_AFFILIATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-semibold"
              >
                <span>Plataforma CandleX-IA</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <div>
                <a
                  href={BROKER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-fuchsia-400 hover:text-fuchsia-300 font-semibold"
                >
                  <span>Cadastro HIOVE</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <p className="text-[11px] text-slate-400">
                Acesse a sala de operações de Opções Binárias, o robô CandleX-IA e a corretora recomendada.
              </p>
            </div>
          </div>

        </div>

        {/* Legal Risk Disclaimer */}
        <div className="pt-8 border-t border-slate-800/80 space-y-3">
          <div className="flex items-center gap-2 text-slate-400 font-semibold text-[11px]">
            <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>AVISO LEGAL E DE RISCO</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            As operações em contratos de Opções Binárias e instrumentos de tempo de expiração fixo envolvem risco de perda de capital. Opere apenas quantias adequadas ao seu perfil de gerenciamento de risco. O Robô CandleX-IA é uma ferramenta de automação e auxílio técnico baseada em algoritmos preditivos de Price Action, não constituindo garantia absoluta de lucros. Os resultados passados não garantem lucros futuros.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 text-[11px] text-slate-400 font-mono">
            <span>© {new Date().getFullYear()} {config.brandName}. Todos os direitos reservados.</span>
            <div className="flex items-center gap-3">
              <span>WhatsApp Oficial: {WHATSAPP_DISPLAY}</span>
              <button
                type="button"
                onClick={openAdmin}
                className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 font-semibold cursor-pointer"
              >
                <Settings className="w-3 h-3" />
                <span>ADM</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
