/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AdminConfigProvider, useSiteConfig } from './context/AdminConfigContext';
import { B3BackgroundTicker } from './components/B3BackgroundTicker';
import { AdminModal } from './components/AdminModal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProofBar } from './components/ProofBar';
import { CandleXIaSection } from './components/CandleXIaSection';
import { CertificateSection } from './components/CertificateSection';
import { ProfitCalculator } from './components/ProfitCalculator';
import { Testimonials } from './components/Testimonials';
import { ComparisonSection } from './components/ComparisonSection';
import { ChannelsSection } from './components/ChannelsSection';
import { FaqSection } from './components/FaqSection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { LeadModal } from './components/LeadModal';
import { StickyMobileBar } from './components/StickyMobileBar';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { AnimateIn } from './components/AnimateIn';
import { SocialProofNotification } from './components/SocialProofNotification';
import { LeadFormData } from './types';

function AppContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lastCapturedLead, setLastCapturedLead] = useState<LeadFormData | null>(null);
  const { config } = useSiteConfig();

  const handleLeadCaptured = (data: LeadFormData) => {
    setLastCapturedLead(data);
  };

  return (
    <div
      className="min-h-screen text-slate-100 flex flex-col font-sans selection:bg-emerald-500/20 selection:text-emerald-400 relative"
      style={{ backgroundColor: config.bgColor }}
    >
      {/* B3-style Scrolling Quotes Background + Top Ticker */}
      <B3BackgroundTicker />

      {/* Top Bar following 3-zone contract */}
      <Header onOpenLeadModal={() => setIsModalOpen(true)} />

      {/* Main Landing Page Content */}
      <main className="flex-1 overflow-hidden relative z-10">
        {/* Hero Section: CandleX-IA AI Robot & Mentoria */}
        <AnimateIn>
          <Hero onLeadCaptured={handleLeadCaptured} />
        </AnimateIn>

        {/* Quantified Metrics & Proof Bar */}
        <AnimateIn delay={200}>
          <ProofBar />
        </AnimateIn>

        {/* Direct Reality Comparison: Por que 97% quebram a banca */}
        <AnimateIn>
          <ComparisonSection />
        </AnimateIn>

        {/* Dedicated AI Robot Section: CandleX-IA */}
        <AnimateIn>
          <CandleXIaSection />
        </AnimateIn>

        {/* Dedicated Certificate Section: Certificado Oficial de Conclusão */}
        <AnimateIn>
          <CertificateSection />
        </AnimateIn>

        {/* Interactive Math Risk & Profit Simulator */}
        <AnimateIn>
          <ProfitCalculator />
        </AnimateIn>

        {/* Verified Student Testimonials in Binary Options */}
        <AnimateIn>
          <Testimonials />
        </AnimateIn>

        {/* Community & Direct Contact: Telegram VIP + WhatsApp Oficial */}
        <AnimateIn>
          <ChannelsSection />
        </AnimateIn>

        {/* Objections and FAQ Accordion */}
        <AnimateIn>
          <FaqSection />
        </AnimateIn>

        {/* Final Urgent Conversion Block */}
        <AnimateIn>
          <FinalCta />
        </AnimateIn>
      </main>

      {/* Quiet Footer with Risk Notice & Links */}
      <Footer />

      {/* Floating Instant WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Mobile Sticky Quick Action Bar */}
      <StickyMobileBar onOpenModal={() => setIsModalOpen(true)} />

      {/* Lead Capture Modal Dialog */}
      <LeadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onLeadCaptured={handleLeadCaptured}
      />

      {/* Fake Social Proof Notifications (Popup Bottom Left) */}
      <SocialProofNotification />

      {/* ADM Configuration Modal */}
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
