/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Key, 
  ShieldCheck, 
  Network, 
  Cpu, 
  Layers, 
  RefreshCw, 
  CheckCircle2, 
  ExternalLink,
  Lock,
  GitFork,
  Check,
  Zap,
  Radio
} from 'lucide-react';

export const BentoSuite: React.FC = () => {
  // Bento 1: Shamir's Secret Sharing State
  const [thresholdScheme, setThresholdScheme] = useState<'3-of-5' | '2-of-3'>('3-of-5');
  const [selectedShares, setSelectedShares] = useState<number[]>([1, 2, 3]);

  // Bento 2: Vector Hashing State
  const [vectorSalt, setVectorSalt] = useState('0x7f4e92a1');
  const [isHashing, setIsHashing] = useState(false);

  // Bento 3: Revocation Registry Check State
  const [revocationChecking, setRevocationChecking] = useState(false);
  const [revocationResult, setRevocationResult] = useState<{
    status: string;
    latency: number;
    accumulatorRoot: string;
  }>({
    status: 'VALID & ACTIVE (NON-REVOKED)',
    latency: 14,
    accumulatorRoot: '0x88f2...c019'
  });

  // Bento 4: Cross-Chain Identity Attestation
  const [selectedChain, setSelectedChain] = useState<'ethereum' | 'arbitrum' | 'solana' | 'cosmos'>('ethereum');

  const toggleShare = (shareIndex: number) => {
    if (selectedShares.includes(shareIndex)) {
      if (selectedShares.length > 1) {
        setSelectedShares(selectedShares.filter(s => s !== shareIndex));
      }
    } else {
      setSelectedShares([...selectedShares, shareIndex]);
    }
  };

  const isReconstructed = thresholdScheme === '3-of-5' 
    ? selectedShares.length >= 3 
    : selectedShares.length >= 2;

  const handleTestRevocation = () => {
    setRevocationChecking(true);
    setTimeout(() => {
      setRevocationResult({
        status: 'VALID & ACTIVE (NON-REVOKED)',
        latency: Math.floor(10 + Math.random() * 8),
        accumulatorRoot: `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}`
      });
      setRevocationChecking(false);
    }, 600);
  };

  const handleRehashVector = () => {
    setIsHashing(true);
    setTimeout(() => {
      setVectorSalt(`0x${Math.random().toString(16).substring(2, 10)}`);
      setIsHashing(false);
    }, 500);
  };

  return (
    <section id="bento" className="py-16 px-4 sm:px-6 bg-[#E2E8F0] scroll-mt-20">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Section Header */}
        <div className="border-b border-slate-300 pb-5">
          <div className="flex items-center gap-2 text-cyan-600 font-mono text-xs font-bold uppercase tracking-wider mb-1">
            <Layers className="w-4 h-4" />
            <span>DECENTRALIZED ARCHITECTURE MATRIX</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Core Cryptographic Subsystems (Asset Bento Suite)
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-1 max-w-3xl">
            Explore the four foundational pillars powering zero-knowledge authentication: threshold secret distribution, local vector mathematical transforms, instant on-chain revocation, and cross-chain attestation bridges.
          </p>
        </div>

        {/* 4-Card Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* BENTO 1: Sharded Key Architecture (Shamir's Secret Sharing) - 7 cols */}
          <div className="md:col-span-12 lg:col-span-7 neu-flat p-6 sm:p-7 rounded-3xl flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-700 border border-cyan-500/20">
                  SUBSYSTEM 01 // THRESHOLD CRYPTOGRAPHY
                </span>
                
                {/* Scheme Toggle */}
                <div className="flex items-center gap-1 bg-slate-200 p-0.5 rounded-lg text-xs font-mono">
                  <button
                    onClick={() => setThresholdScheme('3-of-5')}
                    className={`px-2 py-0.5 rounded ${thresholdScheme === '3-of-5' ? 'bg-white text-slate-900 font-bold shadow-sm' : 'text-slate-600'}`}
                  >
                    3-of-5
                  </button>
                  <button
                    onClick={() => setThresholdScheme('2-of-3')}
                    className={`px-2 py-0.5 rounded ${thresholdScheme === '2-of-3' ? 'bg-white text-slate-900 font-bold shadow-sm' : 'text-slate-600'}`}
                  >
                    2-of-3
                  </button>
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                Sharded Key Architecture (Shamir's Secret Sharing)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Private keys are split into independent encrypted polynomial shares. Click shards to test mathematical key reconstruction:
              </p>
            </div>

            {/* Interactive Shard Assembly Diagram */}
            <div className="bg-[#0F172A] p-5 rounded-2xl border border-slate-800 text-white font-mono space-y-4">
              <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-2">
                <span className="text-slate-400">POLYNOMIAL RECONSTRUCTION STATUS:</span>
                <span className={`font-bold flex items-center gap-1 ${isReconstructed ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {isReconstructed ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      KEY ASSEMBLED ({selectedShares.length}/{thresholdScheme === '3-of-5' ? 3 : 2} REQUIRED)
                    </>
                  ) : (
                    `INSUFFICIENT SHARDS (${selectedShares.length}/${thresholdScheme === '3-of-5' ? 3 : 2} REQUIRED)`
                  )}
                </span>
              </div>

              {/* Shard Buttons */}
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].slice(0, thresholdScheme === '3-of-5' ? 5 : 3).map((shareId) => {
                  const isSelected = selectedShares.includes(shareId);
                  const labels = ['Encrypted Cloud', 'Hardware Token', 'Social Peer #1', 'Institutional Guardian', 'Paper QR Master'];
                  return (
                    <button
                      key={shareId}
                      onClick={() => toggleShare(shareId)}
                      className={`p-2.5 rounded-xl text-center border transition-all ${
                        isSelected 
                          ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-[0_0_10px_rgba(0,240,255,0.3)]' 
                          : 'bg-slate-900 border-slate-700 text-slate-500 hover:border-slate-500'
                      }`}
                    >
                      <div className="text-[10px] text-slate-400">SHARE #{shareId}</div>
                      <div className="font-bold text-xs mt-0.5">{isSelected ? 'ACTIVE' : 'OFFLINE'}</div>
                      <div className="text-[8px] text-slate-400 mt-1 truncate">{labels[shareId - 1]}</div>
                    </button>
                  );
                })}
              </div>

              {/* Master Key Reconstruction Hash */}
              <div className="p-2.5 bg-slate-950 rounded-xl text-[11px] flex items-center justify-between">
                <span className="text-slate-500">MASTER SEED:</span>
                <span className={isReconstructed ? "text-emerald-400 font-bold" : "text-slate-600 line-through"}>
                  {isReconstructed ? "did:key:z6Mku7Xb9...Reconstructed" : "Zero-Knowledge Sealed (Pending Shares)"}
                </span>
              </div>
            </div>

            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-600" />
              <span>Zero-Single-Point-of-Failure: Loss of any single device never locks the user out.</span>
            </div>
          </div>

          {/* BENTO 2: Zero-Biometric Storage - 5 cols */}
          <div className="md:col-span-12 lg:col-span-5 neu-flat p-6 sm:p-7 rounded-3xl flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">
                  SUBSYSTEM 02 // ZERO PII
                </span>
                <button
                  onClick={handleRehashVector}
                  className="text-xs font-mono text-cyan-600 hover:text-cyan-700 flex items-center gap-1"
                >
                  <RefreshCw className={`w-3 h-3 ${isHashing ? 'animate-spin' : ''}`} />
                  Re-hash
                </button>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                Zero-Biometric Storage & One-Way Vectoring
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Local device transforms biometric coordinates into irreversible Poseidon hashes. No server ever sees the face.
              </p>
            </div>

            {/* Transform Flow Visual */}
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 bg-white rounded-xl border border-slate-300 shadow-inner flex items-center justify-between">
                <span className="text-slate-500">CLIENT COORDS:</span>
                <span className="text-slate-900 font-semibold">[x: 124.2, y: 89.1, z: 4.8]</span>
              </div>

              <div className="flex justify-center text-cyan-600">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-100">
                  ↓ LOCAL CIRCOM POSEIDON HASH ↓
                </span>
              </div>

              <div className="p-3 bg-[#0F172A] rounded-xl border border-slate-800 text-cyan-300 break-all text-[11px] shadow-sm">
                <div className="text-[10px] text-slate-500 mb-1">PROVEN VECTOR HASH (ONE-WAY):</div>
                0x7a89b...{vectorSalt}...c091
              </div>
            </div>

            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-emerald-600" />
              <span>Immune to subpoena or server leaks: Raw biometric is discarded immediately.</span>
            </div>
          </div>

          {/* BENTO 3: On-Chain Revocation Registry - 6 cols */}
          <div className="md:col-span-12 lg:col-span-6 neu-flat p-6 sm:p-7 rounded-3xl flex flex-col justify-between space-y-5">
            <div>
              <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-700 border border-blue-500/20">
                SUBSYSTEM 03 // REVOCATION DISPATCH
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] mt-3">
                On-Chain Dynamic Revocation Registry
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Sub-second cryptographic accumulator trees synced across decentralized state trees (EAS & Polygon ID).
              </p>
            </div>

            {/* Test Revocation Block */}
            <div className="bg-slate-100 p-4 rounded-2xl border border-slate-200 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">ACCUMULATOR ROOT:</span>
                <span className="text-slate-900 font-bold">{revocationResult.accumulatorRoot}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">QUERY LATENCY:</span>
                <span className="text-emerald-600 font-bold">{revocationResult.latency} ms</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">STATUS:</span>
                <span className="text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded">
                  {revocationResult.status}
                </span>
              </div>
            </div>

            <button
              onClick={handleTestRevocation}
              disabled={revocationChecking}
              className="neu-flat-interactive py-2.5 px-4 rounded-xl text-xs font-mono font-bold text-slate-800 bg-white border border-slate-200 flex items-center justify-center gap-2"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${revocationChecking ? 'animate-spin text-cyan-600' : ''}`} />
              <span>{revocationChecking ? 'Verifying Merkle Tree...' : 'Test Real-Time Revocation Check'}</span>
            </button>
          </div>

          {/* BENTO 4: Cross-Chain Identity Attestation - 6 cols */}
          <div className="md:col-span-12 lg:col-span-6 neu-flat p-6 sm:p-7 rounded-3xl flex flex-col justify-between space-y-5">
            <div>
              <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-700 border border-purple-500/20">
                SUBSYSTEM 04 // INTEROPERABILITY
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] mt-3">
                Cross-Chain Identity Attestation
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Port sovereign credentials seamlessly between EVM networks, Solana, and Cosmos without re-KYC.
              </p>
            </div>

            {/* Network Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
              {[
                { id: 'ethereum', label: 'Ethereum L1', symbol: 'ETH' },
                { id: 'arbitrum', label: 'Arbitrum L2', symbol: 'ARB' },
                { id: 'solana', label: 'Solana SVM', symbol: 'SOL' },
                { id: 'cosmos', label: 'Cosmos IBC', symbol: 'ATOM' }
              ].map((chain) => (
                <button
                  key={chain.id}
                  onClick={() => setSelectedChain(chain.id as any)}
                  className={`p-2 rounded-xl text-center border transition-all ${
                    selectedChain === chain.id
                      ? 'bg-purple-900/10 border-purple-500 text-purple-900 font-bold shadow-sm'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <div className="font-bold">{chain.symbol}</div>
                  <div className="text-[10px] text-slate-500">{chain.label}</div>
                </button>
              ))}
            </div>

            {/* Bridge Status readout */}
            <div className="p-3 bg-white rounded-xl border border-slate-200 font-mono text-xs flex items-center justify-between">
              <span className="text-slate-500">BRIDGE PROTOCOL:</span>
              <span className="text-purple-700 font-bold flex items-center gap-1">
                <GitFork className="w-3.5 h-3.5" />
                {selectedChain.toUpperCase()} ZK-LIGHT-CLIENT ACTIVE
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
