/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SECURITY_AUDITS } from '../data/mockData';
import { SecurityAuditItem } from '../types';
import { ShieldCheck, CheckCircle2, ExternalLink, Hash, Award, Lock, FileText, X } from 'lucide-react';

export const AuditsCompliance: React.FC = () => {
  const [selectedAudit, setSelectedAudit] = useState<SecurityAuditItem | null>(null);

  return (
    <section id="audits-grid" className="py-16 px-4 sm:px-6 bg-[#E2E8F0]">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold text-slate-700 bg-[#F1F5F9] border border-slate-300">
            <Award className="w-3.5 h-3.5 text-cyan-600" />
            <span>RIGOROUS THIRD-PARTY VALIDATION</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Verified Security Audits & Compliance Grid
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Every cryptographic circuit, smart contract, and client-side biometric coordinate extraction module undergoes continuous formal verification by world-tier audit firms.
          </p>
        </div>

        {/* Audit Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SECURITY_AUDITS.map((item) => (
            <div 
              key={item.id}
              className="neu-flat p-6 rounded-3xl flex flex-col justify-between space-y-4 hover:shadow-lg transition-shadow border border-slate-200"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    {item.badge}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">{item.date}</span>
                </div>

                <h3 className="text-base font-bold text-slate-900 mt-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-cyan-600 shrink-0" />
                  <span>{item.auditor}</span>
                </h3>

                <p className="text-xs text-slate-600 mt-1">
                  <strong>Scope:</strong> {item.scope}
                </p>

                <div className="mt-3 p-2.5 bg-slate-100 rounded-xl border border-slate-200 text-xs font-mono">
                  <div className="text-[10px] text-slate-500">CERTIFICATE HASH:</div>
                  <div className="text-cyan-700 font-bold truncate">{item.certHash}</div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs text-emerald-700 font-semibold">{item.status}</span>
                <button
                  onClick={() => setSelectedAudit(item)}
                  className="text-xs font-mono text-cyan-600 hover:text-cyan-700 font-semibold flex items-center gap-1"
                >
                  <span>Inspect Audit</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}

          {/* Continuous Pen-testing block */}
          <div className="neu-flat p-6 rounded-3xl flex flex-col justify-between space-y-4 bg-gradient-to-br from-slate-900 to-slate-800 text-white border border-slate-700">
            <div>
              <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
                ACTIVE BOUNTY PROGRAM
              </div>
              <h3 className="text-lg font-bold mt-2">$2,500,000 Bug Bounty Pool</h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Immunefi-managed continuous zero-day vulnerability bounty covering Circom zk-SNARK circuits, Shamir threshold key recovery, and FIDO2 WebAuthn bindings.
              </p>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-700 text-xs font-mono flex items-center justify-between">
              <span className="text-slate-400">CRITICAL BOUNTY:</span>
              <span className="text-emerald-400 font-bold">$250,000 / flaw</span>
            </div>
          </div>
        </div>

      </div>

      {/* Inspect Audit Modal */}
      {selectedAudit && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="neu-flat bg-white max-w-lg w-full p-6 rounded-3xl shadow-2xl space-y-5 border border-slate-200 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan-600" />
                <span className="font-bold text-slate-900">{selectedAudit.auditor}</span>
              </div>
              <button
                onClick={() => setSelectedAudit(null)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-900">
                <strong>Result:</strong> {selectedAudit.status} ({selectedAudit.badge})
              </div>

              <div className="space-y-1">
                <span className="font-bold text-slate-700">Audit Scope:</span>
                <p className="text-slate-600">{selectedAudit.scope}</p>
              </div>

              <div className="space-y-1">
                <span className="font-bold text-slate-700">Cryptographic Root Hash:</span>
                <div className="p-2 bg-slate-900 text-cyan-300 rounded-lg font-mono text-[11px] break-all">
                  {selectedAudit.certHash}
                </div>
              </div>

              <div className="space-y-1">
                <span className="font-bold text-slate-700">Verification Timestamp:</span>
                <div className="font-mono text-slate-600">{selectedAudit.date}</div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                onClick={() => setSelectedAudit(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200"
              >
                Close Inspector
              </button>
              <a
                href={selectedAudit.reportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-500 flex items-center gap-1.5"
              >
                <span>View Full PDF Report</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
