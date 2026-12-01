/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Activity, 
  Key, 
  Fingerprint, 
  Terminal, 
  Layers, 
  CreditCard, 
  Lock, 
  Menu, 
  X, 
  Zap, 
  Moon, 
  Sun,
  Radio,
  ExternalLink
} from 'lucide-react';
import { AuxiliaryRoute } from '../types';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenAuxiliary: (route: AuxiliaryRoute) => void;
  onOpenWalletModal: () => void;
  onOpenQuickAuth: () => void;
  connectedWalletDid: string | null;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  threatCounter: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  onOpenAuxiliary,
  onOpenWalletModal,
  onOpenQuickAuth,
  connectedWalletDid,
  isDarkMode,
  onToggleTheme,
  threatCounter
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [ping, setPing] = useState(18);
  const [currentTime, setCurrentTime] = useState('');

  // Update ping and time with realistic jitter
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toTimeString().substring(0, 8) + ' UTC');
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);

    const pingInterval = setInterval(() => {
      setPing(Math.floor(16 + Math.random() * 5));
    }, 4000);

    return () => {
      clearInterval(timer);
      clearInterval(pingInterval);
    };
  }, []);

  const navLinks = [
    { id: 'portal', label: 'Auth Portal', icon: Key },
    { id: 'scanner', label: 'Biometric Scanner', icon: Fingerprint },
    { id: 'threat-matrix', label: 'Threat Matrix', icon: Activity, badge: threatCounter > 0 ? `${threatCounter}` : null },
    { id: 'jwt-inspector', label: 'JWT Inspector', icon: Terminal },
    { id: 'bento', label: 'Bento Suite', icon: Layers },
    { id: 'pricing', label: 'Pricing & Calc', icon: CreditCard }
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md transition-colors duration-300">
      {/* Top Tier: DEFCON Status & Live Cryptographic Node Metrics */}
      <div className={`${isDarkMode ? 'bg-[#0B1120] text-slate-300 border-[#1E293B]' : 'bg-[#0F172A] text-slate-200 border-slate-800'} border-b text-[11px] sm:text-xs py-1.5 px-3 sm:px-6`}>
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Status cluster */}
          <div className="flex items-center gap-3 sm:gap-6 flex-wrap font-mono">
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-semibold tracking-wider text-emerald-400">DEFCON 5: ZK-NODES 100% OPERATIONAL</span>
            </div>

            <div className="hidden md:flex items-center gap-1.5 text-slate-300">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              <span>NODE LATENCY:</span>
              <span className="text-cyan-400 font-bold">{ping}ms</span>
            </div>

            <div className="hidden lg:flex items-center gap-1.5 text-slate-300">
              <Radio className="w-3.5 h-3.5 text-blue-400" />
              <span>REVOCATION REGISTRY:</span>
              <span className="text-blue-400 font-semibold">SYNCED (EAS #19820)</span>
            </div>
          </div>

          {/* Right cluster: Time & Fast Whitepaper trigger */}
          <div className="flex items-center gap-3 font-mono text-[11px] text-slate-400 ml-auto">
            <span className="hidden sm:inline-block">{currentTime}</span>
            <button 
              id="top-bar-whitepaper-link"
              onClick={() => onOpenAuxiliary('whitepaper')}
              className="hover:text-cyan-300 transition-colors flex items-center gap-1 text-slate-300 border-l border-slate-700 pl-3"
            >
              <span>ZK Whitepaper v2.4</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Tier: Floating Neumorphic Command Bar */}
      <div className={`px-3 sm:px-6 py-2.5 transition-colors duration-300 ${isDarkMode ? 'bg-[#0F172A]/90 border-b border-slate-800 shadow-xl' : 'bg-[#E2E8F0]/85 border-b border-slate-300/80 shadow-md'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Brand Mark */}
          <div 
            className="flex items-center gap-2.5 cursor-pointer group select-none"
            onClick={() => onNavigate('hero')}
            id="brand-logo-button"
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-cyan-400 shadow-md border border-cyan-500/30 group-hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className={`text-xl font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
                  Cipher<span className="text-cyan-500">DID</span>
                </span>
                <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-500 border border-cyan-500/20">
                  v2.8
                </span>
              </div>
              <p className="text-[10px] text-slate-500 tracking-wider font-mono uppercase hidden sm:block">
                Zero-Knowledge SSI Gateway
              </p>
            </div>
          </div>

          {/* Desktop Nav Links in Neumorphic Pill */}
          <nav className={`hidden xl:flex items-center gap-1 p-1 rounded-full ${isDarkMode ? 'bg-[#1E293B] border border-slate-700/60 shadow-[inset_2px_2px_5px_rgba(0,0,0,0.5)]' : 'bg-[#F1F5F9] border border-white/80 shadow-[inset_2px_2px_5px_#CBD5E1,inset_-2px_-2px_5px_#FFFFFF]'}`}>
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-${link.id}`}
                  onClick={() => onNavigate(link.id)}
                  className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 ${
                    isActive 
                      ? (isDarkMode ? 'bg-cyan-500 text-slate-950 font-semibold shadow-[0_0_12px_rgba(0,240,255,0.4)]' : 'bg-white text-[#0F172A] font-semibold shadow-[2px_2px_5px_#CBD5E1,-2px_-2px_5px_#FFFFFF] border border-slate-200')
                      : (isDarkMode ? 'text-slate-300 hover:text-white hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-white/60')
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? (isDarkMode ? 'text-slate-950' : 'text-cyan-600') : 'text-slate-500'}`} />
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full font-mono animate-pulse">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs: Quick Auth Drawer, Theme Switch, Connect Wallet */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Quick Auth Trigger */}
            <button
              id="header-quick-auth-toggle"
              onClick={onOpenQuickAuth}
              title="Open Quick Auth Drawer"
              className={`hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                isDarkMode 
                  ? 'bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-cyan-500/30 shadow-[2px_2px_5px_rgba(0,0,0,0.5)]' 
                  : 'bg-[#F1F5F9] hover:bg-white text-cyan-700 border border-cyan-600/20 shadow-[3px_3px_7px_#CBD5E1,-3px_-3px_7px_#FFFFFF]'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-cyan-500 fill-cyan-500" />
              <span>Quick Auth</span>
            </button>

            {/* Dark / Light Toggle */}
            <button
              id="header-theme-toggle"
              onClick={onToggleTheme}
              aria-label="Toggle theme mode"
              className={`p-2 rounded-xl text-xs transition-all ${
                isDarkMode 
                  ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700 border border-slate-700 shadow-inner' 
                  : 'bg-[#F1F5F9] text-slate-700 hover:bg-white border border-slate-300 shadow-[2px_2px_5px_#CBD5E1,-2px_-2px_5px_#FFFFFF]'
              }`}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Connect DID Wallet */}
            <button
              id="header-connect-wallet-btn"
              onClick={onOpenWalletModal}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                connectedWalletDid 
                  ? (isDarkMode ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.3)]' : 'bg-emerald-50 text-emerald-800 border border-emerald-400 shadow-[2px_2px_6px_#CBD5E1]')
                  : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-[0_0_15px_rgba(0,240,255,0.3)] active:scale-95'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              {connectedWalletDid ? (
                <span className="font-mono text-[11px] truncate max-w-[110px] sm:max-w-[140px]">
                  {connectedWalletDid.substring(0, 12)}...
                </span>
              ) : (
                <span>Connect DID Wallet</span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="header-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl bg-[#F1F5F9] text-slate-700 shadow-[2px_2px_5px_#CBD5E1,-2px_-2px_5px_#FFFFFF]"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className={`xl:hidden p-4 border-b ${isDarkMode ? 'bg-[#0F172A] border-slate-800 text-white' : 'bg-[#F1F5F9] border-slate-300 text-slate-900'} shadow-xl`}>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  id={`mobile-nav-${link.id}`}
                  onClick={() => {
                    onNavigate(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 p-2.5 rounded-lg text-xs font-medium bg-white/70 text-slate-800 border border-slate-200 shadow-sm text-left"
                >
                  <Icon className="w-4 h-4 text-cyan-600" />
                  <span className="truncate">{link.label}</span>
                  {link.badge && (
                    <span className="ml-auto bg-red-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-mono">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex gap-2 pt-2 border-t border-slate-200">
            <button
              onClick={() => {
                onOpenQuickAuth();
                setMobileMenuOpen(false);
              }}
              className="flex-1 py-2 text-xs font-semibold rounded-lg bg-cyan-500 text-slate-950 flex items-center justify-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5" />
              Quick Auth
            </button>
            <button
              onClick={() => {
                onOpenAuxiliary('whitepaper');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2 text-xs font-semibold rounded-lg bg-slate-800 text-white flex items-center justify-center gap-1"
            >
              Whitepaper
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
