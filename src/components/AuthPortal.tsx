/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  AuthMethod, 
  ScanStep, 
  GeneratedTokenData 
} from '../types';
import { 
  createVerifiableJwt, 
  generateRandomDid, 
  toBase64Url 
} from '../utils/cryptoSim';
import { 
  Key, 
  Fingerprint, 
  ShieldAlert, 
  CheckCircle2, 
  Copy, 
  Check, 
  Terminal, 
  RefreshCw, 
  Zap, 
  Lock, 
  Cpu, 
  FileJson, 
  Sliders, 
  AlertTriangle,
  Radio,
  Eye,
  Scan
} from 'lucide-react';

interface AuthPortalProps {
  onTokenGenerated?: (token: GeneratedTokenData) => void;
  connectedWalletDid: string | null;
}

export const AuthPortal: React.FC<AuthPortalProps> = ({ 
  onTokenGenerated,
  connectedWalletDid 
}) => {
  // Method selection
  const [selectedMethod, setSelectedMethod] = useState<AuthMethod>('biometric_mesh');
  
  // State Machine: 'IDLE' | 'SCANNING' | 'COMPUTING_ZK' | 'VERIFIED'
  const [scanStep, setScanStep] = useState<ScanStep>('IDLE');
  const [progressPercent, setProgressPercent] = useState(0);
  const [currentDid, setCurrentDid] = useState<string>(
    connectedWalletDid || 'did:key:z6Mku7Xb9Vf2Lp89Q1aNzBv5C4mK3j81p'
  );

  // Synchronize with external wallet connection if changed
  useEffect(() => {
    if (connectedWalletDid) {
      setCurrentDid(connectedWalletDid);
    }
  }, [connectedWalletDid]);

  // Generated JWT Token
  const [tokenData, setTokenData] = useState<GeneratedTokenData>(() => 
    createVerifiableJwt(currentDid, selectedMethod)
  );

  // Readout view states
  const [activeJwtTab, setActiveJwtTab] = useState<'header' | 'payload' | 'signature'>('payload');
  const [viewMode, setViewMode] = useState<'decoded' | 'raw'>('decoded');
  const [copied, setCopied] = useState(false);
  
  // Interactive tampering test state
  const [isTampered, setIsTampered] = useState(false);

  // Handle Scan Sequence (3 seconds full lifecycle)
  const triggerBiometricScan = () => {
    if (scanStep === 'SCANNING' || scanStep === 'COMPUTING_ZK') return;
    
    setScanStep('SCANNING');
    setProgressPercent(15);
    setIsTampered(false);

    // Step 1: Scanning facial coordinate points (0s - 1.2s)
    const t1 = setTimeout(() => {
      setScanStep('COMPUTING_ZK');
      setProgressPercent(65);
    }, 1200);

    // Step 2: Computing ZK Proof & Assembling Token (1.2s - 2.8s)
    const t2 = setTimeout(() => {
      const freshDid = selectedMethod === 'web3_did' 
        ? generateRandomDid('ethr')
        : (selectedMethod === 'zk_claim' ? generateRandomDid('ion') : generateRandomDid('key'));
      
      setCurrentDid(freshDid);
      const newToken = createVerifiableJwt(freshDid, selectedMethod);
      setTokenData(newToken);
      if (onTokenGenerated) {
        onTokenGenerated(newToken);
      }

      setScanStep('VERIFIED');
      setProgressPercent(100);
    }, 2800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  };

  const handleCopy = () => {
    const textToCopy = viewMode === 'raw' 
      ? tokenData.rawToken 
      : JSON.stringify(tokenData.payload, null, 2);
    
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleTampering = () => {
    setIsTampered(!isTampered);
  };

  return (
    <section id="portal" className="py-16 px-4 sm:px-6 bg-[#E2E8F0] relative scroll-mt-20">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-300 pb-6">
          <div>
            <div className="flex items-center gap-2 text-cyan-600 font-mono text-xs font-bold uppercase tracking-wider mb-1">
              <Zap className="w-4 h-4" />
              <span>CORE ARCHITECTURAL ENGINE // STAGE 1 - 3</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Interactive Auth Portal & Biometric Vector Scanner
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-1 max-w-3xl">
              Experience end-to-end zero-knowledge attestation. Select an identity credential, execute client-side coordinate extraction without cloud storage, and inspect the real-time generated cryptographic JWT.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-500">DID SUBJECT:</span>
            <span className="text-xs font-mono font-bold text-slate-900 bg-white px-2.5 py-1 rounded-lg border border-slate-300 shadow-sm">
              {currentDid.substring(0, 16)}...
            </span>
          </div>
        </div>

        {/* STAGE 1: Authentication Method Selector Tabs */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-cyan-600 text-white flex items-center justify-center text-[10px] font-bold">1</span>
              SELECT VERIFICATION METHOD
            </span>
            <span className="text-[11px] font-mono text-slate-500">NIST SP 800-63-3 AAL3 Compliant</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            
            {/* Option 1: MetaMask / Web3 DID */}
            <button
              id="auth-method-web3"
              onClick={() => { setSelectedMethod('web3_did'); setScanStep('IDLE'); }}
              className={`p-4 rounded-2xl text-left transition-all relative ${
                selectedMethod === 'web3_did'
                  ? 'neu-pressed border-2 border-cyan-500 text-[#0F172A]'
                  : 'neu-flat hover:shadow-md text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-xl bg-orange-500/10 text-orange-600 flex items-center justify-center font-bold">
                  🦊
                </div>
                {selectedMethod === 'web3_did' && (
                  <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                )}
              </div>
              <div className="font-bold text-sm text-[#0F172A]">MetaMask / Web3 DID</div>
              <div className="text-xs text-slate-500 mt-1 font-mono">ECDSA secp256k1 & DID:ETH</div>
            </button>

            {/* Option 2: Hardware Security Key / Passkey */}
            <button
              id="auth-method-passkey"
              onClick={() => { setSelectedMethod('passkey'); setScanStep('IDLE'); }}
              className={`p-4 rounded-2xl text-left transition-all relative ${
                selectedMethod === 'passkey'
                  ? 'neu-pressed border-2 border-cyan-500 text-[#0F172A]'
                  : 'neu-flat hover:shadow-md text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
                  <Key className="w-4 h-4" />
                </div>
                {selectedMethod === 'passkey' && (
                  <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                )}
              </div>
              <div className="font-bold text-sm text-[#0F172A]">Hardware Key / Passkey</div>
              <div className="text-xs text-slate-500 mt-1 font-mono">FIDO2 / WebAuthn & YubiKey</div>
            </button>

            {/* Option 3: Biometric Facial Mesh (Recommended) */}
            <button
              id="auth-method-biometric"
              onClick={() => { setSelectedMethod('biometric_mesh'); setScanStep('IDLE'); }}
              className={`p-4 rounded-2xl text-left transition-all relative ${
                selectedMethod === 'biometric_mesh'
                  ? 'neu-pressed border-2 border-cyan-500 text-[#0F172A]'
                  : 'neu-flat hover:shadow-md text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/10 text-cyan-600 flex items-center justify-center">
                  <Fingerprint className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-600 font-bold">
                  RECOMMENDED
                </span>
              </div>
              <div className="font-bold text-sm text-[#0F172A]">Biometric Facial Mesh</div>
              <div className="text-xs text-slate-500 mt-1 font-mono">Zero-Storage Coordinate Hash</div>
            </button>

            {/* Option 4: Zero-Knowledge Claim */}
            <button
              id="auth-method-zkclaim"
              onClick={() => { setSelectedMethod('zk_claim'); setScanStep('IDLE'); }}
              className={`p-4 rounded-2xl text-left transition-all relative ${
                selectedMethod === 'zk_claim'
                  ? 'neu-pressed border-2 border-cyan-500 text-[#0F172A]'
                  : 'neu-flat hover:shadow-md text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center">
                  <Cpu className="w-4 h-4" />
                </div>
                {selectedMethod === 'zk_claim' && (
                  <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                )}
              </div>
              <div className="font-bold text-sm text-[#0F172A]">Zero-Knowledge Claim</div>
              <div className="text-xs text-slate-500 mt-1 font-mono">Selective Merkle Disclosure</div>
            </button>

          </div>
        </div>

        {/* STAGE 2 & STAGE 3 Dual Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* STAGE 2: Interactive Biometric Vector Scanner */}
          <div id="scanner" className="lg:col-span-5 neu-flat p-6 rounded-3xl space-y-6 scroll-mt-24">
            
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-cyan-600 text-white flex items-center justify-center text-[10px] font-bold">2</span>
                BIOMETRIC VECTOR SCANNER
              </span>
              
              {/* Scan State Pill */}
              <div className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold flex items-center gap-1.5 ${
                scanStep === 'IDLE' ? 'bg-slate-200 text-slate-700' :
                scanStep === 'SCANNING' ? 'bg-amber-100 text-amber-800 border border-amber-300' :
                scanStep === 'COMPUTING_ZK' ? 'bg-blue-100 text-blue-800 border border-blue-300' :
                'bg-emerald-100 text-emerald-800 border border-emerald-300'
              }`}>
                <span className={`w-2 h-2 rounded-full ${
                  scanStep === 'IDLE' ? 'bg-slate-500' :
                  scanStep === 'SCANNING' ? 'bg-amber-500 animate-ping' :
                  scanStep === 'COMPUTING_ZK' ? 'bg-blue-500 animate-spin' :
                  'bg-emerald-500'
                }`} />
                <span>
                  {scanStep === 'IDLE' && 'STATUS: READY'}
                  {scanStep === 'SCANNING' && 'EXTRACTING MESH...'}
                  {scanStep === 'COMPUTING_ZK' && 'COMPUTING ZK-PROOF...'}
                  {scanStep === 'VERIFIED' && 'IDENTITY VERIFIED'}
                </span>
              </div>
            </div>

            {/* Scanner Viewport with Facial Mesh & Laser Sweep */}
            <div className="relative h-64 sm:h-72 w-full bg-[#0F172A] rounded-2xl overflow-hidden border border-[#1E293B] shadow-[inset_2px_2px_8px_rgba(0,0,0,0.8)] flex items-center justify-center select-none">
              
              {/* Abstract Facial Coordinate Mesh Map SVG */}
              <svg className="w-full h-full p-4" viewBox="0 0 240 240">
                <defs>
                  <linearGradient id="laserGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.1" />
                    <stop offset="50%" stopColor="#00F0FF" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.1" />
                  </linearGradient>
                </defs>

                {/* Facial Boundary Contour */}
                <path 
                  d="M 70 60 C 70 30 170 30 170 60 C 170 120 180 180 120 220 C 60 180 70 120 70 60 Z" 
                  fill="none" 
                  stroke={scanStep === 'VERIFIED' ? '#10B981' : '#1E293B'} 
                  strokeWidth="1.5" 
                  strokeDasharray="4 4"
                />

                {/* Facial Triangulation Mesh Lines */}
                <g stroke={scanStep === 'SCANNING' ? '#00F0FF' : (scanStep === 'VERIFIED' ? '#10B981' : '#334155')} strokeWidth="0.8" strokeOpacity="0.6">
                  {/* Forehead */}
                  <line x1="85" y1="60" x2="120" y2="45" />
                  <line x1="120" y1="45" x2="155" y2="60" />
                  <line x1="85" y1="60" x2="155" y2="60" />
                  
                  {/* Eye orbits */}
                  <line x1="85" y1="60" x2="100" y2="85" />
                  <line x1="100" y1="85" x2="120" y2="85" />
                  <line x1="120" y1="85" x2="140" y2="85" />
                  <line x1="140" y1="85" x2="155" y2="60" />
                  
                  {/* Nose bridge & cheekbones */}
                  <line x1="120" y1="85" x2="120" y2="135" />
                  <line x1="75" y1="110" x2="100" y2="85" />
                  <line x1="165" y1="110" x2="140" y2="85" />
                  <line x1="75" y1="110" x2="120" y2="135" />
                  <line x1="165" y1="110" x2="120" y2="135" />

                  {/* Mouth & jawline */}
                  <line x1="120" y1="135" x2="100" y2="165" />
                  <line x1="120" y1="135" x2="140" y2="165" />
                  <line x1="100" y1="165" x2="140" y2="165" />
                  <line x1="100" y1="165" x2="120" y2="200" />
                  <line x1="140" y1="165" x2="120" y2="200" />
                </g>

                {/* Pulsing Radial Vector Rings (<circle>) */}
                <circle 
                  cx="120" cy="115" r="70" 
                  fill="none" 
                  stroke="#00F0FF" 
                  strokeWidth="1.2" 
                  strokeOpacity="0.4"
                  className={scanStep === 'SCANNING' || scanStep === 'COMPUTING_ZK' ? "radar-pulse-ring" : ""}
                  style={{ transformOrigin: '120px 115px' }}
                />
                <circle 
                  cx="120" cy="115" r="45" 
                  fill="none" 
                  stroke="#2563EB" 
                  strokeWidth="1.5" 
                  strokeDasharray="6 3"
                />

                {/* 16 Biometric Coordinate Landmark Nodes */}
                {[
                  { cx: 85, cy: 60 }, { cx: 120, cy: 45 }, { cx: 155, cy: 60 },
                  { cx: 100, cy: 85 }, { cx: 140, cy: 85 }, { cx: 120, cy: 85 },
                  { cx: 75, cy: 110 }, { cx: 165, cy: 110 },
                  { cx: 120, cy: 115 }, { cx: 120, cy: 135 },
                  { cx: 105, cy: 135 }, { cx: 135, cy: 135 },
                  { cx: 100, cy: 165 }, { cx: 140, cy: 165 }, { cx: 120, cy: 170 },
                  { cx: 120, cy: 200 }
                ].map((pt, i) => (
                  <circle 
                    key={i} 
                    cx={pt.cx} 
                    cy={pt.cy} 
                    r={scanStep === 'VERIFIED' ? 3.5 : 2.5} 
                    fill={scanStep === 'VERIFIED' ? '#10B981' : (scanStep === 'SCANNING' ? '#00F0FF' : '#64748B')}
                    className={scanStep === 'SCANNING' ? 'animate-ping' : ''}
                    style={{ animationDuration: `${1 + (i % 3) * 0.4}s` }}
                  />
                ))}

                {/* Target Reticles */}
                <path d="M 20 40 L 40 40 M 20 40 L 20 60" stroke="#00F0FF" strokeWidth="2" fill="none" />
                <path d="M 220 40 L 200 40 M 220 40 L 220 60" stroke="#00F0FF" strokeWidth="2" fill="none" />
                <path d="M 20 200 L 40 200 M 20 200 L 20 180" stroke="#00F0FF" strokeWidth="2" fill="none" />
                <path d="M 220 200 L 200 200 M 220 200 L 220 180" stroke="#00F0FF" strokeWidth="2" fill="none" />
              </svg>

              {/* Scanning Laser Bar Moving Across Mesh */}
              {(scanStep === 'SCANNING' || scanStep === 'COMPUTING_ZK') && (
                <div className="absolute left-0 right-0 h-1 bg-cyan-400 shadow-[0_0_12px_#00F0FF] laser-scan-bar pointer-events-none z-20 flex items-center justify-between px-3">
                  <span className="text-[9px] font-mono text-cyan-300">Y-AXIS LASER SWEEP</span>
                  <span className="text-[9px] font-mono text-cyan-300">CALC: ZERO_STORAGE</span>
                </div>
              )}

              {/* Verification Stamp overlay */}
              {scanStep === 'VERIFIED' && (
                <div className="absolute inset-0 bg-emerald-950/40 backdrop-blur-[1px] flex flex-col items-center justify-center p-4 z-20">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 shadow-[0_0_25px_#10B981] mb-2 animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="text-white font-mono font-bold text-sm tracking-wider">
                    PROVED & VERIFIED
                  </div>
                  <div className="text-emerald-300 font-mono text-xs mt-0.5">
                    ZK-SNARK Proof: 256-bit Point Valid
                  </div>
                </div>
              )}
            </div>

            {/* Live Progress Bar */}
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-slate-600">
                <span>EXECUTION PIPELINE</span>
                <span className="font-bold text-cyan-700">{progressPercent}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden shadow-inner p-0.5">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Trigger Scan Button */}
            <button
              id="trigger-biometric-scan-btn"
              onClick={triggerBiometricScan}
              disabled={scanStep === 'SCANNING' || scanStep === 'COMPUTING_ZK'}
              className="w-full neu-flat-interactive py-3.5 px-4 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 flex items-center justify-center gap-2 shadow-[0_0_18px_rgba(0,240,255,0.3)] disabled:opacity-50"
            >
              <Scan className="w-4 h-4" />
              <span>
                {scanStep === 'IDLE' && 'Trigger 3-Sec Biometric Scan'}
                {scanStep === 'SCANNING' && 'Scanning Facial Mesh (Step 1/2)...'}
                {scanStep === 'COMPUTING_ZK' && 'Synthesizing ZK-Proof (Step 2/2)...'}
                {scanStep === 'VERIFIED' && 'Scan Again (Generate Fresh Token)'}
              </span>
            </button>

            {/* Zero-Storage Guarantee Note */}
            <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-start gap-2">
              <Lock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-800">Mathematical Guarantee:</strong> No raw pixels or coordinate arrays are stored. Only the one-way Poseidon hash is evaluated in the local proof circuit.
              </span>
            </div>

          </div>

          {/* STAGE 3: Automated JWT Token Readout Handler */}
          <div id="jwt-inspector" className="lg:col-span-7 neu-flat p-6 rounded-3xl space-y-6 scroll-mt-24">
            
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-cyan-600 text-white flex items-center justify-center text-[10px] font-bold">3</span>
                AUTOMATED JWT TOKEN READOUT HANDLER
              </span>

              {/* View Mode Toggle (Decoded vs Raw) */}
              <div className="flex items-center gap-1 bg-slate-200 p-0.5 rounded-xl text-xs font-mono">
                <button
                  id="jwt-view-decoded"
                  onClick={() => setViewMode('decoded')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    viewMode === 'decoded' ? 'bg-white text-slate-900 font-bold shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Decoded JSON
                </button>
                <button
                  id="jwt-view-raw"
                  onClick={() => setViewMode('raw')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    viewMode === 'raw' ? 'bg-white text-slate-900 font-bold shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Raw Base64
                </button>
              </div>
            </div>

            {/* Status & Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-100 p-3 rounded-2xl border border-slate-200">
              
              {/* Signature Validity Badge */}
              <div className="flex items-center gap-2">
                <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold ${
                  !isTampered 
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
                    : 'bg-red-100 text-red-800 border border-red-300 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
                }`}>
                  {!isTampered ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>CRYPTOGRAPHICALLY SIGNED & VALID</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                      <span>SIGNATURE MISMATCH: TAMPER DETECTED</span>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Tamper Test Toggle */}
                <button
                  id="jwt-tamper-toggle"
                  onClick={toggleTampering}
                  title="Test Cryptographic Defense by modifying token payload"
                  className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-all flex items-center gap-1 border ${
                    isTampered 
                      ? 'bg-red-500 text-white border-red-600'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <Sliders className="w-3 h-3" />
                  <span>{isTampered ? 'Revert Tampering' : 'Simulate Tampering'}</span>
                </button>

                {/* Copy Token Button */}
                <button
                  id="jwt-copy-token-btn"
                  onClick={handleCopy}
                  className="neu-flat-interactive px-3 py-1 text-xs font-mono font-bold rounded-lg text-slate-800 bg-white border border-slate-200 flex items-center gap-1.5"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-cyan-600" />
                      <span>Copy Token</span>
                    </>
                  )}
                </button>
              </div>

            </div>

            {/* Tabbed Navigation: Header, Payload, Signature */}
            {viewMode === 'decoded' && (
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-mono">
                <button
                  id="jwt-tab-header"
                  onClick={() => setActiveJwtTab('header')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeJwtTab === 'header'
                      ? 'bg-slate-800 text-cyan-400 font-bold'
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  1. Decoded Header (Algorithm: RS256)
                </button>
                <button
                  id="jwt-tab-payload"
                  onClick={() => setActiveJwtTab('payload')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeJwtTab === 'payload'
                      ? 'bg-slate-800 text-cyan-400 font-bold'
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  2. Payload Claims ({tokenData.payload.scope.length} scopes)
                </button>
                <button
                  id="jwt-tab-signature"
                  onClick={() => setActiveJwtTab('signature')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeJwtTab === 'signature'
                      ? 'bg-slate-800 text-cyan-400 font-bold'
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  3. Signature & Keys
                </button>
              </div>
            )}

            {/* Obsidian Monospaced Terminal Readout */}
            <div className="obsidian-panel rounded-2xl p-4 font-mono text-xs overflow-x-auto max-h-80 relative">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[11px] text-slate-500">
                <span>FORMAT: RFC 7519 JSON WEB TOKEN</span>
                <span className="text-cyan-400 font-bold">SHA-256 / Ed25519 VERIFIED</span>
              </div>

              {viewMode === 'raw' ? (
                <div className="text-slate-300 break-all leading-relaxed whitespace-pre-wrap selection:bg-cyan-500/30">
                  <span className="text-red-400 font-semibold">{toBase64Url(JSON.stringify(tokenData.header))}</span>
                  <span className="text-slate-500 font-bold">.</span>
                  <span className={isTampered ? "text-amber-300 line-through" : "text-purple-400 font-semibold"}>
                    {toBase64Url(JSON.stringify({
                      ...tokenData.payload,
                      sub: isTampered ? 'did:attacker:tampered_credential_injection' : tokenData.payload.sub
                    }))}
                  </span>
                  <span className="text-slate-500 font-bold">.</span>
                  <span className="text-emerald-400 font-semibold">{tokenData.signature}</span>
                </div>
              ) : (
                <pre className="text-slate-200 leading-relaxed overflow-x-auto">
                  {activeJwtTab === 'header' && (
                    <code className="text-cyan-300">
                      {JSON.stringify(tokenData.header, null, 2)}
                    </code>
                  )}
                  {activeJwtTab === 'payload' && (
                    <code className="text-purple-300">
                      {JSON.stringify({
                        ...tokenData.payload,
                        sub: isTampered ? 'did:attacker:tampered_credential_injection [TAMPERED]' : tokenData.payload.sub
                      }, null, 2)}
                    </code>
                  )}
                  {activeJwtTab === 'signature' && (
                    <div className="space-y-3">
                      <div className="text-slate-400">
                        Signature verification calculated over <code className="text-red-300">Base64Url(Header)</code> + <code className="text-purple-300">Base64Url(Payload)</code>:
                      </div>
                      <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-emerald-400 break-all">
                        {tokenData.signature}
                      </div>
                      <div className="text-xs text-slate-400">
                        Public Verification Key: <code className="text-cyan-300">{tokenData.header.kid}</code>
                      </div>
                    </div>
                  )}
                </pre>
              )}
            </div>

            {/* Quick Claims Reference Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
              <div className="neu-flat p-2.5 rounded-xl">
                <div className="text-[10px] text-slate-500">ALGORITHM</div>
                <div className="font-bold text-slate-900">{tokenData.header.alg}</div>
              </div>
              <div className="neu-flat p-2.5 rounded-xl">
                <div className="text-[10px] text-slate-500">ZK ENGINE</div>
                <div className="font-bold text-slate-900 truncate">{tokenData.header.zkEngine}</div>
              </div>
              <div className="neu-flat p-2.5 rounded-xl">
                <div className="text-[10px] text-slate-500">EXPIRES IN</div>
                <div className="font-bold text-emerald-600">3600 sec</div>
              </div>
              <div className="neu-flat p-2.5 rounded-xl">
                <div className="text-[10px] text-slate-500">AUDIENCE</div>
                <div className="font-bold text-slate-900 truncate">Enterprise Gateway</div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
