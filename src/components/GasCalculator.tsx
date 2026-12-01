/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useId } from 'react';
import { CreditCard, Sliders, DollarSign, Clock, Zap, Check, ArrowRight } from 'lucide-react';

interface GasCalculatorProps {
  onSelectTier?: (tier: string) => void;
}

export const GasCalculator: React.FC<GasCalculatorProps> = ({ onSelectTier }) => {
  // Input 1: Daily Active Authentications (1,000 to 10,000,000)
  const [dailyAuths, setDailyAuths] = useState<number>(250000);
  const dailyAuthsInputId = useId();

  // Input 2: Claim Complexity ('basic' | 'mfa' | 'full_zk')
  const [complexity, setComplexity] = useState<'basic' | 'mfa' | 'full_zk'>('mfa');

  // Multipliers based on complexity
  const complexityMultiplier = complexity === 'basic' ? 1.0 : (complexity === 'mfa' ? 1.5 : 2.2);
  const baseLatencyReduction = complexity === 'basic' ? 240 : (complexity === 'mfa' ? 380 : 540); // ms saved compared to SMS/OAuth redirects

  // Calculations
  // Legacy server auth cost: database queries, SMS OTP costs ($0.03 per OTP), HSM licensing, server instances
  const legacyAnnualCost = (dailyAuths * 365) * (0.015 * complexityMultiplier);
  // CipherDID edge verification cost (amortized micro-cents per ZK verification)
  const cipherDidAnnualCost = (dailyAuths * 365) * 0.0018;
  const annualSavings = Math.max(0, legacyAnnualCost - cipherDidAnnualCost);

  const formattedAuths = dailyAuths >= 1000000 
    ? `${(dailyAuths / 1000000).toFixed(1)}M` 
    : `${(dailyAuths / 1000).toFixed(0)}k`;

  return (
    <section id="pricing" className="py-16 px-4 sm:px-6 bg-[#E2E8F0] scroll-mt-20">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold text-slate-700 bg-[#F1F5F9] border border-slate-300">
            <Sliders className="w-3.5 h-3.5 text-cyan-600" />
            <span>ROI & INFRASTRUCTURE MODEL</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Interactive ZK-Proof Gas & Latency Calculator
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Quantify infrastructure cost reductions and latency savings by switching from centralized database authentications and SMS OTPs to CipherDID edge ZK circuits.
          </p>
        </div>

        {/* Interactive Calculator Workbench */}
        <div className="neu-flat p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Controls (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Slider 1: Daily Active Authentications */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor={dailyAuthsInputId} className="text-xs font-mono font-bold text-slate-700 uppercase">
                  Daily Active Authentications
                </label>
                <span className="text-base font-mono font-bold text-cyan-700 bg-white px-3 py-1 rounded-xl border border-slate-300 shadow-sm">
                  {formattedAuths} / day
                </span>
              </div>

              <input
                id={dailyAuthsInputId}
                type="range"
                min={1000}
                max={10000000}
                step={25000}
                value={dailyAuths}
                onChange={(e) => setDailyAuths(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-300 rounded-lg appearance-none cursor-pointer accent-cyan-600"
              />

              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>1,000 (Early Web3 App)</span>
                <span>1,000,000</span>
                <span>10,000,000 (Global Enterprise)</span>
              </div>
            </div>

            {/* Selector 2: Identity Claim Complexity */}
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold text-slate-700 uppercase">
                Identity Claim Complexity
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setComplexity('basic')}
                  className={`p-3 rounded-xl text-left border transition-all ${
                    complexity === 'basic'
                      ? 'bg-cyan-900/10 border-cyan-500 text-cyan-900 font-bold shadow-sm'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <div className="text-xs font-bold">Basic Signature</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Ed25519 Web3 Signature</div>
                </button>

                <button
                  type="button"
                  onClick={() => setComplexity('mfa')}
                  className={`p-3 rounded-xl text-left border transition-all ${
                    complexity === 'mfa'
                      ? 'bg-cyan-900/10 border-cyan-500 text-cyan-900 font-bold shadow-sm'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <div className="text-xs font-bold">Biometric Mesh ZK</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Vector Poseidon Circuit</div>
                </button>

                <button
                  type="button"
                  onClick={() => setComplexity('full_zk')}
                  className={`p-3 rounded-xl text-left border transition-all ${
                    complexity === 'full_zk'
                      ? 'bg-cyan-900/10 border-cyan-500 text-cyan-900 font-bold shadow-sm'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <div className="text-xs font-bold">Merkle Proof ZK</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Multi-Claim Attestation</div>
                </button>
              </div>
            </div>

            {/* Preset Quick Benchmarks */}
            <div className="flex items-center gap-2 pt-2 text-xs font-mono">
              <span className="text-slate-500">PRESETS:</span>
              <button 
                type="button"
                onClick={() => { setDailyAuths(25000); setComplexity('basic'); }}
                className="px-2 py-1 bg-white rounded-lg border border-slate-200 hover:bg-slate-50"
              >
                Fintech MVP (25k)
              </button>
              <button 
                type="button"
                onClick={() => { setDailyAuths(500000); setComplexity('mfa'); }}
                className="px-2 py-1 bg-white rounded-lg border border-slate-200 hover:bg-slate-50"
              >
                NeoBank Scale (500k)
              </button>
              <button 
                type="button"
                onClick={() => { setDailyAuths(5000000); setComplexity('full_zk'); }}
                className="px-2 py-1 bg-white rounded-lg border border-slate-200 hover:bg-slate-50"
              >
                Gov SSI (5M)
              </button>
            </div>

          </div>

          {/* Metric Outputs (Right 5 Cols) */}
          <div className="lg:col-span-5 bg-[#0F172A] p-6 sm:p-7 rounded-2xl text-white font-mono space-y-6 shadow-xl border border-slate-800">
            <div className="text-xs text-slate-400 uppercase tracking-wider flex items-center justify-between border-b border-slate-800 pb-3">
              <span>PROJECTED ANNUAL ROI</span>
              <span className="text-emerald-400 font-bold">LIVE MODEL</span>
            </div>

            {/* Metric 1: Cost Savings */}
            <div>
              <div className="text-xs text-slate-400">Total Infrastructure Savings:</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 mt-1 flex items-baseline gap-1">
                <span>${(annualSavings).toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
                <span className="text-xs font-normal text-slate-400">/ year</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 font-sans">
                Savings generated by eliminating SMS OTP carriers and high-concurrency relational DB licensing.
              </p>
            </div>

            {/* Metric 2: Latency Savings */}
            <div className="border-t border-slate-800 pt-4">
              <div className="text-xs text-slate-400">Authentication Latency Reduction:</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400 mt-1 flex items-baseline gap-1">
                <span>{baseLatencyReduction} ms</span>
                <span className="text-xs font-normal text-slate-400">faster sign-on</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 font-sans">
                Sub-20ms edge proof evaluation vs. 400ms+ centralized OAuth redirect roundtrips.
              </p>
            </div>

            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-[11px] text-slate-300 space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500">Legacy IAM Run Cost:</span>
                <span className="text-red-400">${Math.round(legacyAnnualCost).toLocaleString()} / yr</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">CipherDID ZK Run Cost:</span>
                <span className="text-emerald-400">${Math.round(cipherDidAnnualCost).toLocaleString()} / yr</span>
              </div>
            </div>
          </div>

        </div>

        {/* Enterprise Pricing Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          
          {/* Tier 1: Developer */}
          <div className="neu-flat p-6 rounded-3xl flex flex-col justify-between space-y-4">
            <div>
              <div className="text-xs font-mono font-bold text-slate-500 uppercase">COMMUNITY</div>
              <h3 className="text-xl font-bold text-slate-900 mt-1">Developer Sandbox</h3>
              <div className="text-2xl font-extrabold text-slate-900 mt-2">$0 <span className="text-xs font-normal text-slate-500">/ forever</span></div>
              <p className="text-xs text-slate-600 mt-2">Up to 25,000 monthly authentications for Web3 testnets and prototype apps.</p>
              
              <ul className="space-y-2 mt-4 text-xs text-slate-700">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-600" /> W3C Verifiable Credentials</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-600" /> Circom Browser SDK</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-600" /> Community Discord Support</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectTier && onSelectTier('Developer')}
              className="neu-flat-interactive w-full py-2.5 rounded-xl text-xs font-bold text-slate-800 bg-white border border-slate-200"
            >
              Start Free Integration
            </button>
          </div>

          {/* Tier 2: Protocol & Growth (Featured) */}
          <div className="neu-flat p-6 rounded-3xl border-2 border-cyan-500 flex flex-col justify-between space-y-4 relative shadow-xl">
            <span className="absolute -top-3 right-6 bg-cyan-500 text-slate-950 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full uppercase">
              MOST POPULAR
            </span>

            <div>
              <div className="text-xs font-mono font-bold text-cyan-700 uppercase">SCALE</div>
              <h3 className="text-xl font-bold text-slate-900 mt-1">Growth Protocol</h3>
              <div className="text-2xl font-extrabold text-slate-900 mt-2">$490 <span className="text-xs font-normal text-slate-500">/ month</span></div>
              <p className="text-xs text-slate-600 mt-2">For high-growth Web3 protocols, neo-banks, and SaaS up to 1,000,000 auths/mo.</p>
              
              <ul className="space-y-2 mt-4 text-xs text-slate-700">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-600" /> Full Biometric Mesh ZK Circuit</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-600" /> RFC 7519 JWT OAuth Bridge</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-600" /> On-Chain EAS & Polygon ID Registry</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-600" /> 99.95% SLA Guarantee</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectTier && onSelectTier('Growth Protocol')}
              className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-cyan-500 shadow-md active:scale-95"
            >
              Deploy Growth Tier
            </button>
          </div>

          {/* Tier 3: Enterprise Custom */}
          <div className="neu-flat p-6 rounded-3xl flex flex-col justify-between space-y-4">
            <div>
              <div className="text-xs font-mono font-bold text-slate-500 uppercase">SOVEREIGN</div>
              <h3 className="text-xl font-bold text-slate-900 mt-1">Enterprise Dedicated</h3>
              <div className="text-2xl font-extrabold text-slate-900 mt-2">Custom <span className="text-xs font-normal text-slate-500">SLA contract</span></div>
              <p className="text-xs text-slate-600 mt-2">Dedicated ZK nodes, custom Circom circuits, SOC2 Type II compliance audits.</p>
              
              <ul className="space-y-2 mt-4 text-xs text-slate-700">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-600" /> Unlimited Authentications</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-600" /> Shamir Institutional Custody</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-600" /> 24/7 Dedicated SecOps Channel</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-cyan-600" /> 99.999% High Availability SLA</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectTier && onSelectTier('Enterprise')}
              className="neu-flat-interactive w-full py-2.5 rounded-xl text-xs font-bold text-slate-800 bg-white border border-slate-200"
            >
              Request Custom Quote
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
