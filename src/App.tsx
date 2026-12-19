/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AdminConfigProvider, useSiteConfig } from './context/AdminConfigContext';
import { B3BackgroundTicker } from './components/B3BackgroundTicker';
import { AdminModal } from './components/AdminModal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AnimateIn } from './components/AnimateIn';
import { InAppBrowserBanner, InAppBrowserModal } from './components/InAppBrowserModal';

function AppContent() {
  const { config, accountId, isLoadingAccount, accountNotFound, pendingExternalLink, setPendingExternalLink } = useSiteConfig();

  if (isLoadingAccount) {
    return (
      <div
        className="min-h-screen text-slate-100 flex items-center justify-center font-sans"
        style={{ backgroundColor: config.bgColor }}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-amber-400 border-t-transparent animate-spin" />
          <span className="text-xs text-slate-400 font-mono">Carregando perfil...</span>
        </div>
      </div>
    );
  }

  if (accountNotFound) {
    return (
      <div
        className="min-h-screen text-slate-100 flex items-center justify-center p-6 font-sans"
        style={{ backgroundColor: config.bgColor }}
      >
        <div className="max-w-md w-full rounded-2xl bg-slate-900/90 border border-slate-800 p-8 text-center space-y-4 shadow-2xl">
          <h1 className="text-xl font-extrabold text-white">Perfil não encontrado</h1>
          <p className="text-sm text-slate-400">
            O link <span className="font-mono text-amber-400">{accountId}</span> ainda não foi criado no painel ADM.
          </p>
          <a
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-all"
          >
            Ir para a página principal
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen text-slate-100 flex flex-col font-sans selection:bg-emerald-500/20 selection:text-emerald-400 relative"
      style={{ backgroundColor: config.bgColor }}
    >
      {/* TikTok In-App Browser Helper Banner */}
      <InAppBrowserBanner />

      {/* Prominent Single-Row B3 Quotes Ticker at the Top */}
      <B3BackgroundTicker />

      {/* Top Bar */}
      <Header />

      {/* Main Content: Hero with Trading Chart Background & Action Buttons */}
      <main className="flex-1 overflow-hidden relative z-10 flex flex-col justify-center">
        <AnimateIn>
          <Hero />
        </AnimateIn>
      </main>

      {/* Hidden ADM Configuration Modal */}
      <AdminModal />

      {/* TikTok In-App Browser Link Helper Modal */}
      <InAppBrowserModal
        pendingLink={pendingExternalLink}
        onClose={() => setPendingExternalLink(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AdminConfigProvider>
      <AppContent />
    </AdminConfigProvider>
  );
}
