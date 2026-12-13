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
import { Footer } from './components/Footer';
import { AnimateIn } from './components/AnimateIn';

function AppContent() {
  const { config } = useSiteConfig();

  return (
    <div
      className="min-h-screen text-slate-100 flex flex-col font-sans selection:bg-emerald-500/20 selection:text-emerald-400 relative"
      style={{ backgroundColor: config.bgColor }}
    >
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

      {/* Quiet Footer with Secret ADM Trigger */}
      <Footer />

      {/* Hidden ADM Configuration Modal */}
      <AdminModal />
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
