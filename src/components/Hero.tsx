/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  FileCode, 
  Cpu, 
  Lock, 
  Key, 
  CheckCircle2, 
  Sparkles,
  RefreshCw,
  Eye,
  Hash
} from 'lucide-react';
import { AuxiliaryRoute } from '../types';

interface HeroProps {
  onLaunchPortal: () => void;
  onOpenAuxiliary: (route: AuxiliaryRoute) => void;
  isDarkMode: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  onLaunchPortal,
  onOpenAuxiliary,
  isDarkMode
}) => {
  const [vaultRotating, setVaultRotating] = useState(false);
  const [pulseActive, setPulseActive] = useState(true);
  const [verifiedCount, setVerifiedCount] = useState(4829104);

  const handlePulseTrigger = () => {
    setVaultRotating(true);
    setPulseActive(true);
    setVerifiedCount(prev => prev + 1);
    setTimeout(() => setVaultRotating(false), 1200);
  };

  return (
    <section id="hero" className="relative py-12 md:py-20 px-4 sm:px-6 overflow-hidden">
      {/* Subtle background circuit coordinates */}
      <div className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-slate-400" />
              <circle cx="0" cy="0" r="1.5" fill="currentColor" className="text-cyan-500" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Headlines, Value Prop, CTAs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* High-tech pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[#F1F5F9] border border-slate-300 shadow-[inset_2px_2px_4px_#CBD5E1,inset_-2px_-2px_4px_#FFFFFF] text-slate-700">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span className="text-cyan-600 font-bold uppercase tracking-wider">Next-Gen SSI Architecture</span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-500">PlonK & Groth16 Circuits</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-[#0F172A] leading-[1.1]">
              SELF-SOVEREIGN IDENTITY WITH{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600">
                ZERO-KNOWLEDGE
              </span>{' '}
              AUTHORIZATION.
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Authenticate users without passwords, central databases, or credential leaks using 
              mathematically encrypted ZK-proofs and client-side biometric vector validation.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="hero-launch-portal-btn"
                onClick={onLaunchPortal}
                className="neu-flat-interactive px-6 py-3.5 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 flex items-center gap-2.5 shadow-[0_0_20px_rgba(0,240,255,0.35)] group active:scale-95"
              >
                <span>Launch Auth Portal</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-whitepaper-btn"
                onClick={() => onOpenAuxiliary('whitepaper')}
                className="neu-flat-interactive px-6 py-3.5 rounded-2xl font-semibold text-sm text-slate-700 hover:text-slate-950 flex items-center gap-2 border border-slate-300"
              >
                <FileCode className="w-4 h-4 text-slate-500" />
                <span>Explore Whitepaper & Architecture</span>
              </button>
            </div>

            {/* Security Proof Stats Row */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 max-w-xl">
              <div className="neu-flat p-3.5 rounded-2xl">
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Breach Liability</div>
                <div className="text-lg sm:text-xl font-bold text-[#0F172A] flex items-center gap-1 mt-0.5">
                  <span className="text-emerald-600">0%</span>
                  <span className="text-xs font-normal text-slate-500">Stored PII</span>
                </div>
              </div>

              <div className="neu-flat p-3.5 rounded-2xl">
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Proof Verification</div>
                <div className="text-lg sm:text-xl font-bold text-[#0F172A] flex items-center gap-1 mt-0.5">
                  <span className="text-cyan-600">&lt; 18ms</span>
                  <span className="text-xs font-normal text-slate-500">Latency</span>
                </div>
              </div>

              <div className="neu-flat p-3.5 rounded-2xl">
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Total Proofs</div>
                <div className="text-lg sm:text-xl font-bold text-[#0F172A] flex items-center gap-1 mt-0.5 font-mono">
                  <span>{(verifiedCount / 1000000).toFixed(2)}M</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Layered 3D SVG Identity Vault with Dynamic Pulsing Biometric Rings */}
          <div className="lg:col-span-5 relative">
            
            {/* Neumorphic Outer Plinth */}
            <div className="neu-flat rounded-3xl p-6 sm:p-8 relative overflow-hidden">
              
              {/* Vault Header Bar */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200/80">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                  <span className="text-xs font-mono text-slate-500 ml-2">VAULT // ZERO_STORAGE_CORE</span>
                </div>

                <button
                  onClick={handlePulseTrigger}
                  title="Simulate Cryptographic Recalculation"
                  className="p-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${vaultRotating ? 'animate-spin text-cyan-600' : ''}`} />
                </button>
              </div>

              {/* 3D SVG Identity Vault with Dynamic Laser Vector Rings */}
              <div className="relative h-64 sm:h-72 w-full flex items-center justify-center">
                
                {/* SVG Biometric Vector & Vault Animation */}
                <svg className="w-full h-full max-w-[280px] max-h-[280px]" viewBox="0 0 300 300">
                  <defs>
                    <linearGradient id="vaultGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00F0FF" />
                      <stop offset="50%" stopColor="#2563EB" />
                      <stop offset="100%" stopColor="#7C3AED" />
                    </linearGradient>
                    <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="6" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* Outer Orbit Rings */}
                  <circle 
                    cx="150" cy="150" r="130" 
                    fill="none" 
                    stroke="#CBD5E1" 
                    strokeWidth="1.5" 
                    strokeDasharray="4 8"
                  />
                  
                  {/* Pulsing Vector Ring 1 */}
                  <circle 
                    cx="150" cy="150" r="105" 
                    fill="none" 
                    stroke="url(#vaultGrad)" 
                    strokeWidth="2" 
                    className={pulseActive ? "radar-pulse-ring" : ""}
                    style={{ transformOrigin: 'center' }}
                  />

                  {/* Rotating Coordinate Compass */}
                  <g className={vaultRotating ? "animate-spin" : ""} style={{ transformOrigin: 'center', animationDuration: '4s' }}>
                    <circle cx="150" cy="150" r="80" fill="none" stroke="#94A3B8" strokeWidth="1" strokeDasharray="2 4" />
                    <line x1="150" y1="30" x2="150" y2="270" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="30" y1="150" x2="270" y2="150" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />
                  </g>

                  {/* Laser Coordinate Points */}
                  <circle cx="150" cy="70" r="4" fill="#00F0FF" filter="url(#cyanGlow)" />
                  <circle cx="210" cy="110" r="3.5" fill="#2563EB" />
                  <circle cx="210" cy="190" r="3.5" fill="#10B981" />
                  <circle cx="150" cy="230" r="4" fill="#00F0FF" filter="url(#cyanGlow)" />
                  <circle cx="90" cy="190" r="3.5" fill="#7C3AED" />
                  <circle cx="90" cy="110" r="3.5" fill="#2563EB" />

                  {/* Obsidian Core Vault Disc */}
                  <circle cx="150" cy="150" r="52" fill="#0F172A" stroke="#1E293B" strokeWidth="3" />
                  <circle cx="150" cy="150" r="46" fill="#0F172A" stroke="#00F0FF" strokeWidth="1.2" strokeDasharray="8 4" />

                  {/* Cryptographic Shield & Key Icon in Center */}
                  <path 
                    d="M 150 126 L 166 133 V 151 C 166 161 150 169 150 169 C 150 169 134 161 134 151 V 133 Z" 
                    fill="none" 
                    stroke="#00F0FF" 
                    strokeWidth="2.5" 
                    strokeLinejoin="round" 
                  />
                  <circle cx="150" cy="145" r="4.5" fill="#10B981" />
                  <line x1="150" y1="150" x2="150" y2="158" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" />
                </svg>

                {/* Overlaid Floating Credential Badges */}
                <div className="absolute top-2 left-0 sm:-left-2 bg-white/95 backdrop-blur-sm border border-slate-200 px-2.5 py-1.5 rounded-xl shadow-md flex items-center gap-1.5 text-[11px] font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="font-semibold text-slate-800">ZK-Proof: Validated</span>
                </div>

                <div className="absolute bottom-4 left-0 bg-white/95 backdrop-blur-sm border border-slate-200 px-2.5 py-1.5 rounded-xl shadow-md flex items-center gap-1.5 text-[11px] font-mono">
                  <Key className="w-3.5 h-3.5 text-cyan-600" />
                  <span className="font-semibold text-slate-800">Shamir Shares: 3/5 Assembled</span>
                </div>

                <div className="absolute top-4 right-0 bg-white/95 backdrop-blur-sm border border-slate-200 px-2.5 py-1.5 rounded-xl shadow-md flex items-center gap-1.5 text-[11px] font-mono">
                  <Cpu className="w-3.5 h-3.5 text-blue-600" />
                  <span className="font-semibold text-slate-800">Entropy: 256-bit</span>
                </div>
              </div>

              {/* Obsidian Inset Code Terminal Preview */}
              <div className="obsidian-panel rounded-xl p-3 mt-4 text-xs font-mono text-slate-300">
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
                  <span className="text-cyan-400 flex items-center gap-1">
                    <Hash className="w-3 h-3" />
                    ATTESTATION_ROOT
                  </span>
                  <span className="text-emerald-400">STATUS: PROVEN_VALID</span>
                </div>
                <div className="text-cyan-300 break-all text-[11px] leading-relaxed">
                  0x9c4f...e3b8 (Curve BLS12-381) - Zero Biometric Leakage
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
