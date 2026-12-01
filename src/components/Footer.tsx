/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Activity, 
  MessageSquare, 
  ExternalLink, 
  Github, 
  Twitter, 
  Linkedin, 
  CheckCircle2, 
  Radio, 
  Lock, 
  Hash, 
  Mail,
  ArrowRight
} from 'lucide-react';
import { AuxiliaryRoute } from '../types';

interface FooterProps {
  onOpenAuxiliary: (route: AuxiliaryRoute) => void;
  onShowToast: (msg: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAuxiliary, onShowToast }) => {
  const [liveHash, setLiveHash] = useState('0x4d91...a8f2');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);

    const hashTimer = setInterval(() => {
      const randHex = Math.random().toString(16).substring(2, 10);
      const randHex2 = Math.random().toString(16).substring(2, 6);
      setLiveHash(`0x${randHex}...${randHex2}`);
    }, 3000);

    return () => {
      clearInterval(timer);
      clearInterval(hashTimer);
    };
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      onShowToast('Please enter a valid email for security advisories.');
      return;
    }
    setSubscribed(true);
    onShowToast('Subscribed to CipherDID Critical Security Bulletins.');
  };

  return (
    <footer className="w-full bg-[#0F172A] text-slate-300 border-t border-slate-800 pt-12 pb-8 px-4 sm:px-6 relative overflow-hidden">
      
      {/* Top Hash Stream Ticker */}
      <div className="max-w-7xl mx-auto mb-10 pb-6 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
        <div className="flex items-center gap-2 text-cyan-400">
          <Activity className="w-4 h-4 animate-pulse text-cyan-400" />
          <span className="font-bold">LIVE CRYPTOGRAPHIC HASH STREAM:</span>
          <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800 text-emerald-400 font-bold">
            {liveHash}
          </span>
          <span className="text-slate-500 hidden md:inline-block">(Block #21,894,012 EAS Anchor)</span>
        </div>

        <div className="flex items-center gap-4 text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>UPTIME: <strong className="text-white">99.998%</strong></span>
          </div>
          <span className="text-slate-600">|</span>
          <span>{currentTime}</span>
        </div>
      </div>

      {/* Neumorphic Grid Matrix Tiles */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Brand & Direct Channels (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-slate-900 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.3)]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Cipher<span className="text-cyan-400">DID</span>
            </span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Next-generation decentralized identity (SSI) and zero-knowledge proof (ZKP) authorization platform. Securing the world's most demanding Web3 protocols, fintechs, and enterprises without central password databases or biometric data stores.
          </p>

          {/* Direct WhatsApp Channel */}
          <div className="pt-2">
            <a
              href="https://wa.me/2349032486346?text=I%20am%20interested%20in%20Decentralized%20Identity%20Security%20Portal%20Onboarding"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Direct WhatsApp Channel</span>
              <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 pt-2">
            <a 
              href="https://github.com/cipherdid" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800"
              aria-label="CipherDID GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a 
              href="https://x.com/cipherdid_zk" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 border border-slate-800"
              aria-label="CipherDID X Twitter"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a 
              href="https://linkedin.com/company/cipherdid" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-blue-400 border border-slate-800"
              aria-label="CipherDID LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Cryptographic Architecture & Standards (2 cols) */}
        <div className="lg:col-span-2 space-y-3">
          <div className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
            Architecture
          </div>
          <ul className="space-y-2 text-xs text-slate-400 font-mono">
            <li>
              <button onClick={() => onOpenAuxiliary('whitepaper')} className="hover:text-white text-left">
                ZK Whitepaper v2.4
              </button>
            </li>
            <li>
              <button onClick={() => onOpenAuxiliary('status')} className="hover:text-white text-left">
                Live Node Status
              </button>
            </li>
            <li>
              <button onClick={() => onOpenAuxiliary('jwt-inspector')} className="hover:text-white text-left">
                JWT Manual Validator
              </button>
            </li>
            <li>
              <button onClick={() => onOpenAuxiliary('audits')} className="hover:text-white text-left">
                Security Audits
              </button>
            </li>
            <li>
              <a href="https://github.com/cipherdid" target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1">
                Circom Circuits <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </li>
          </ul>
        </div>

        {/* Protocols & Standards (2 cols) */}
        <div className="lg:col-span-2 space-y-3">
          <div className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
            Standards
          </div>
          <ul className="space-y-2 text-xs text-slate-400 font-mono">
            <li>W3C Credentials</li>
            <li>DID:ION & DID:ETH</li>
            <li>Ethereum EAS</li>
            <li>RFC 7519 (JWT)</li>
            <li>FIDO2 / WebAuthn</li>
            <li>Shamir's SSS</li>
          </ul>
        </div>

        {/* Legal & Security Advisory Newsletter (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
            Security Advisories & Bulletins
          </div>
          <p className="text-xs text-slate-400">
            Subscribe for zero-day cryptographic updates, circuit upgrades, and enterprise IAM CVE disclosures.
          </p>

          {subscribed ? (
            <div className="p-3 bg-slate-900 border border-emerald-500/40 text-emerald-400 text-xs rounded-xl flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Subscribed with cryptographic confirmation.</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="flex gap-1.5">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="secops@yourcompany.com"
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Join</span>
                </button>
              </div>
              <div className="text-[10px] text-slate-500 font-mono">
                No tracking cookies. Zero PII storage guaranteed.
              </div>
            </form>
          )}

          {/* Auxiliary Policy Links */}
          <div className="flex flex-wrap gap-3 pt-2 text-xs font-mono text-slate-400 border-t border-slate-800">
            <button onClick={() => onOpenAuxiliary('privacy')} className="hover:text-cyan-400">
              Zero-Knowledge Privacy Policy
            </button>
            <span>·</span>
            <button onClick={() => onOpenAuxiliary('terms')} className="hover:text-cyan-400">
              Protocol SLA & Terms
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Bar: Copyright & Protocol Verification */}
      <div className="max-w-7xl mx-auto pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
        <div>
          © 2026 CipherDID Foundation. All cryptographic rights reserved.
        </div>
        <div className="flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-cyan-400" />
          <span>ZERO-KNOWLEDGE AUTHENTICATION PORTAL</span>
        </div>
      </div>

    </footer>
  );
};
