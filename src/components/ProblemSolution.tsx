/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PROBLEM_SOLUTION_COMPARISON } from '../data/mockData';
import { XCircle, CheckCircle2, ShieldAlert, ShieldCheck, ArrowRight, Database, Lock } from 'lucide-react';

export const ProblemSolution: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 bg-[#E2E8F0]">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold text-slate-700 bg-[#F1F5F9] border border-slate-300">
            <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
            <span>ARCHITECTURAL COMPARISON</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Centralized Vulnerability vs. Zero-Knowledge Sovereignty
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Why enterprise IAM systems are retiring password databases and centralized OAuth silos in favor of mathematical zero-knowledge verification.
          </p>
        </div>

        {/* Side-by-Side Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Legacy Card (Red Accent / Vulnerability) */}
          <div className="neu-flat p-6 sm:p-8 rounded-3xl border-t-4 border-t-red-500 relative space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Legacy Centralized Auth</h3>
                  <div className="text-xs font-mono text-red-600 font-semibold">Passwords, SMS OTP, Central OAuth Silos</div>
                </div>
              </div>
              <span className="text-xs font-mono px-2 py-1 rounded bg-red-100 text-red-700 font-bold">
                HIGH LIABILITY
              </span>
            </div>

            <div className="space-y-4">
              {PROBLEM_SOLUTION_COMPARISON.legacy.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-2xl bg-red-50/50 border border-red-200/60">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-slate-900">{item.title}</div>
                    <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-red-100/70 rounded-xl text-xs text-red-800 font-mono">
              <strong>Average Enterprise Breach Cost (2025 IBM Security Report):</strong> $4.88 Million per compromised credential store.
            </div>
          </div>

          {/* CipherDID Vault Card (Emerald & Cyan Accent / Sovereign) */}
          <div className="neu-flat p-6 sm:p-8 rounded-3xl border-t-4 border-t-cyan-500 relative space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-cyan-100 text-cyan-600 flex items-center justify-center">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">CipherDID Zero-Knowledge Vault</h3>
                  <div className="text-xs font-mono text-cyan-700 font-semibold">Self-Sovereign Identity & ZK-Proofs</div>
                </div>
              </div>
              <span className="text-xs font-mono px-2 py-1 rounded bg-emerald-100 text-emerald-800 font-bold">
                ZERO COMPROMISE
              </span>
            </div>

            <div className="space-y-4">
              {PROBLEM_SOLUTION_COMPARISON.cipher.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-2xl bg-emerald-50/50 border border-emerald-200/60">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-slate-900">{item.title}</div>
                    <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-emerald-100/70 rounded-xl text-xs text-emerald-900 font-mono">
              <strong>Cryptographic Guarantee:</strong> You cannot lose what you never store. 100% immune to honeypot database dumps.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
