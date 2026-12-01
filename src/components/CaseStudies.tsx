/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/mockData';
import { Building2, TrendingUp, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';

export const CaseStudies: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(CASE_STUDIES[0].id);

  const activeStudy = CASE_STUDIES.find(s => s.id === activeTab) || CASE_STUDIES[0];

  return (
    <section className="py-16 px-4 sm:px-6 bg-[#E2E8F0]">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold text-slate-700 bg-[#F1F5F9] border border-slate-300">
            <Building2 className="w-3.5 h-3.5 text-cyan-600" />
            <span>PRODUCTION DEPLOYMENTS</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Enterprise Case Studies Gallery
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            See how leading Web3 DeFi protocols, regulated Swiss neobanks, genomic healthcare systems, and sovereign identity federations deploy CipherDID.
          </p>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
          {CASE_STUDIES.map((study) => (
            <button
              key={study.id}
              onClick={() => setActiveTab(study.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-mono font-semibold transition-all ${
                activeTab === study.id
                  ? 'neu-pressed border-2 border-cyan-500 text-cyan-800'
                  : 'neu-flat hover:shadow text-slate-700'
              }`}
            >
              {study.category}
            </button>
          ))}
        </div>

        {/* Case Study Details Card */}
        <div className="neu-flat p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto border border-slate-200 shadow-xl">
          
          {/* Left Column: Details */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-cyan-700 uppercase tracking-wider">
                {activeStudy.category} // {activeStudy.client}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
                {activeStudy.title}
              </h3>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {activeStudy.description}
            </p>

            {/* Architecture Highlight Inset */}
            <div className="p-4 bg-slate-100 rounded-2xl border border-slate-200 space-y-1">
              <div className="text-xs font-mono font-bold text-slate-700 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-cyan-600" />
                ARCHITECTURE SPECIFICATION:
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-mono">
                {activeStudy.architectureHighlight}
              </p>
            </div>

            {/* Technology Chips */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono text-slate-500">CRYPTOGRAPHIC STACK:</div>
              <div className="flex flex-wrap gap-1.5">
                {activeStudy.technologies.map((tech, idx) => (
                  <span 
                    key={idx}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white border border-slate-300 text-slate-800 shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Hero Metric Plinth */}
          <div className="lg:col-span-5 bg-[#0F172A] text-white p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-2xl flex flex-col justify-between space-y-6">
            <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider border-b border-slate-800 pb-3">
              PRIMARY MEASURED OUTCOME
            </div>

            <div>
              <div className="text-4xl sm:text-5xl font-extrabold text-emerald-400 font-mono tracking-tight">
                {activeStudy.metricValue}
              </div>
              <div className="text-sm text-slate-300 font-semibold mt-1">
                {activeStudy.metricLabel}
              </div>
            </div>

            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs text-slate-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Independent third-party telemetry verified in production.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
