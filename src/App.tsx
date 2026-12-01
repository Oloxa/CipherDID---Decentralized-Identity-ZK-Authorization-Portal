/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  AuxiliaryRoute, 
  GeneratedTokenData, 
  ThreatLogItem 
} from './types';
import { getInitialThreatLogs, generateHexHash } from './utils/cryptoSim';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProtocolMarquee } from './components/ProtocolMarquee';
import { AuthPortal } from './components/AuthPortal';
import { ThreatMatrix } from './components/ThreatMatrix';
import { BentoSuite } from './components/BentoSuite';
import { ProblemSolution } from './components/ProblemSolution';
import { GasCalculator } from './components/GasCalculator';
import { AuditsCompliance } from './components/AuditsCompliance';
import { CaseStudies } from './components/CaseStudies';
import { FaqSection } from './components/FaqSection';
import { OnboardingForm } from './components/OnboardingForm';
import { Footer } from './components/Footer';
import { WalletModal } from './components/WalletModal';
import { QuickAuthDrawer } from './components/QuickAuthDrawer';
import { AuxiliaryModal } from './components/AuxiliaryModal';
import { Toast } from './components/Toast';

export default function App() {
  // Navigation & View state
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [auxiliaryRoute, setAuxiliaryRoute] = useState<AuxiliaryRoute>(null);

  // Threat Matrix state & attacks
  const [threatLogs, setThreatLogs] = useState<ThreatLogItem[]>(() => getInitialThreatLogs());
  const [threatCounter, setThreatCounter] = useState<number>(1);

  // Wallet connection state
  const [connectedWalletDid, setConnectedWalletDid] = useState<string | null>(null);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState<boolean>(false);

  // Quick Auth Drawer state
  const [isQuickAuthOpen, setIsQuickAuthOpen] = useState<boolean>(false);

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Theme state: Slate Neumorphic vs Obsidian Cyberpunk Dark
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // Update document theme classes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#0B1120';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#E2E8F0';
    }
  }, [isDarkMode]);

  // Handle in-page smooth navigation
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(prev => prev === message ? null : prev);
    }, 4500);
  };

  // Inject Threat Simulation: Sybil, Replay, or Brute Force
  const handleInjectThreat = (type: 'sybil' | 'replay' | 'brute') => {
    const now = new Date();
    const timeStr = now.toTimeString().substring(0, 8) + ' UTC';
    let newLog: ThreatLogItem;

    if (type === 'sybil') {
      newLog = {
        id: `threat-${Date.now()}`,
        timestamp: timeStr,
        didOrigin: `did:bot:${generateHexHash(8)}...sybil`,
        method: 'Synthesized Distributed Nodes (Sybil)',
        ipHash: '185.220.***.99 (Tor Cluster)',
        location: 'Multiple Geographies (Botnet)',
        threatIndex: 94,
        status: 'Blocked',
        attackType: 'Sybil Attack Defense',
        isSimulated: true
      };
      showToast('Sybil Attack Intercepted! Poseidon nullifier collision triggered immediate block (Threat Score: 94%).');
    } else if (type === 'replay') {
      newLog = {
        id: `threat-${Date.now()}`,
        timestamp: timeStr,
        didOrigin: `did:replay:${generateHexHash(8)}...stale`,
        method: 'Expired Nonce Re-broadcast',
        ipHash: '91.240.***.14 (Hong Kong)',
        location: 'Hong Kong, HK',
        threatIndex: 98,
        status: 'Blocked',
        attackType: 'Replay Signature Mismatch',
        isSimulated: true
      };
      showToast('Replay Attack Blocked! Timestamp nonce expired outside 60-second valid window (Threat Score: 98%).');
    } else {
      newLog = {
        id: `threat-${Date.now()}`,
        timestamp: timeStr,
        didOrigin: `did:stuff:${generateHexHash(8)}...enum`,
        method: 'Key Stuffing / Credential Leak Dump',
        ipHash: '45.154.***.77 (Seychelles)',
        location: 'Victoria, SC',
        threatIndex: 89,
        status: 'Blocked',
        attackType: 'Stuffing Filter',
        isSimulated: true
      };
      showToast('Key Stuffing Blocked! Unknown elliptic curve signature format rejected at ingress filter.');
    }

    setThreatLogs(prev => [newLog, ...prev]);
    setThreatCounter(prev => prev + 1);
  };

  const handleSelectTier = (tier: string) => {
    handleNavigate('onboarding-form');
    showToast(`Selected "${tier}" tier. Please submit your enterprise specifications.`);
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isDarkMode ? 'bg-[#0B1120] text-slate-100' : 'bg-[#E2E8F0] text-[#0F172A]'}`}>
      
      {/* 1. Top Threat Level Bar & Dual-Tier Command Header */}
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenAuxiliary={setAuxiliaryRoute}
        onOpenWalletModal={() => setIsWalletModalOpen(true)}
        onOpenQuickAuth={() => setIsQuickAuthOpen(true)}
        connectedWalletDid={connectedWalletDid}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        threatCounter={threatCounter}
      />

      <main className="flex-1">
        {/* 2. High-Tech Neumorphic Hero Section */}
        <Hero
          onLaunchPortal={() => handleNavigate('portal')}
          onOpenAuxiliary={setAuxiliaryRoute}
          isDarkMode={isDarkMode}
        />

        {/* 3. Live Identity Protocol Marquee */}
        <ProtocolMarquee />

        {/* 4. Multi-Stage Interactive Auth Portal & Biometric Scanner (Core Feature) */}
        <AuthPortal
          onTokenGenerated={(token) => {
            showToast('Cryptographic JWT Generated & Validated on Edge Node!');
          }}
          connectedWalletDid={connectedWalletDid}
        />

        {/* 5. Security Threat Logging Matrix (Interactive Workspace) */}
        <ThreatMatrix
          threatLogs={threatLogs}
          onInjectThreat={handleInjectThreat}
          threatCounter={threatCounter}
        />

        {/* 6. Asset Bento Block System (Asymmetric 4-Card Bento) */}
        <BentoSuite />

        {/* 7. Problem vs. Solution Comparison */}
        <ProblemSolution />

        {/* 8. Interactive ZK-Proof Gas & Latency Calculator */}
        <GasCalculator
          onSelectTier={handleSelectTier}
        />

        {/* 9. Verified Security Audits & Compliance Grid */}
        <AuditsCompliance />

        {/* 10. Enterprise Case Studies Gallery */}
        <CaseStudies />

        {/* 11. Interactive Security FAQ Accordion */}
        <FaqSection />

        {/* 12. Encrypted Onboarding Form */}
        <OnboardingForm
          onShowToast={showToast}
        />
      </main>

      {/* 13. Neumorphic Grid Matrix Footer */}
      <Footer
        onOpenAuxiliary={setAuxiliaryRoute}
        onShowToast={showToast}
      />

      {/* Slide-over Quick Auth Drawer */}
      <QuickAuthDrawer
        isOpen={isQuickAuthOpen}
        onClose={() => setIsQuickAuthOpen(false)}
        connectedDid={connectedWalletDid}
        onShowToast={showToast}
      />

      {/* Connect DID Wallet Modal */}
      <WalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        connectedDid={connectedWalletDid}
        onConnect={(did) => {
          setConnectedWalletDid(did);
          showToast(`Connected DID Wallet: ${did.substring(0, 16)}...`);
        }}
        onDisconnect={() => {
          setConnectedWalletDid(null);
          showToast('DID Session Disconnected.');
        }}
      />

      {/* Auxiliary Modals (/whitepaper, /privacy, /terms, /status, /jwt-inspector) */}
      <AuxiliaryModal
        route={auxiliaryRoute}
        onClose={() => setAuxiliaryRoute(null)}
        onShowToast={showToast}
      />

      {/* Floating Neumorphic Toast */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />

    </div>
  );
}
