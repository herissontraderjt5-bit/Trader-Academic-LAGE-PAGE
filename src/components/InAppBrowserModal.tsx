import React, { useState } from 'react';
import { X, Copy, Check, ExternalLink, MoreHorizontal, ArrowUpRight, ShieldAlert } from 'lucide-react';

export const isTikTokInAppBrowser = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /tiktok|musical_ly|bytedancewebview|bytelocale/i.test(ua);
};

interface InAppBrowserModalProps {
  pendingLink: { url: string; label: string } | null;
  onClose: () => void;
}

export const InAppBrowserBanner: React.FC = () => {
  const [copiedPage, setCopiedPage] = useState(false);

  if (!isTikTokInAppBrowser()) return null;

  const handleCopyPage = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedPage(true);
      setTimeout(() => setCopiedPage(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="w-full bg-amber-500/15 border-b border-amber-500/40 px-3 py-2 text-xs text-amber-100 flex flex-wrap items-center justify-center gap-2 z-40 relative">
      <span className="text-center">
        No TikTok? Toque em <strong className="text-amber-300">•••</strong> no canto superior direito e escolha{' '}
        <strong className="text-amber-300">"Abrir no navegador"</strong>.
      </span>
      <button
        type="button"
        onClick={handleCopyPage}
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-400 text-slate-950 font-bold text-[11px] hover:bg-amber-300 transition-colors cursor-pointer"
      >
        {copiedPage ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
        <span>{copiedPage ? 'Link copiado!' : 'Copiar link da página'}</span>
      </button>
    </div>
  );
};

export const InAppBrowserModal: React.FC<InAppBrowserModalProps> = ({ pendingLink, onClose }) => {
  const [copied, setCopied] = useState<'link' | 'page' | null>(null);

  if (!pendingLink) return null;

  const handleCopy = async (text: string, type: 'link' | 'page') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-[#0B111E] border border-amber-500/40 rounded-2xl shadow-2xl p-6 space-y-5 text-center">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mx-auto w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
          <ShieldAlert className="w-6 h-6" />
        </div>

        <div className="space-y-1.5">
          <h3 className="text-lg font-extrabold text-white">
            Abra no seu navegador
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            O navegador interno do TikTok costuma bloquear links externos como{' '}
            <strong className="text-amber-300">{pendingLink.label}</strong>.
          </p>
        </div>

        {/* Step by Step Instructions */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-left space-y-2.5 text-xs text-slate-200">
          <div className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center shrink-0 text-[11px]">
              1
            </span>
            <span>
              Toque nos <strong>3 pontinhos</strong>{' '}
              <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-mono">
                <MoreHorizontal className="w-3.5 h-3.5" />
              </span>{' '}
              no canto superior direito do TikTok.
            </span>
          </div>
          <div className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center shrink-0 text-[11px]">
              2
            </span>
            <span>
              Escolha <strong className="text-amber-300">"Abrir no navegador"</strong> (Chrome ou Safari) para acessar sem bloqueios.
            </span>
          </div>
        </div>

        {/* Copy & Fallback Actions */}
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => handleCopy(pendingLink.url, 'link')}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm transition-all cursor-pointer"
          >
            {copied === 'link' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied === 'link' ? 'Link copiado! Cole no Chrome/Safari' : `Copiar link de ${pendingLink.label}`}</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy(window.location.href, 'page')}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-all cursor-pointer"
          >
            {copied === 'page' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
            <span>{copied === 'page' ? 'Link desta página copiado!' : 'Copiar link desta página'}</span>
          </button>

          <a
            href={pendingLink.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Tentar abrir mesmo assim</span>
          </a>
        </div>
      </div>
    </div>
  );
};
