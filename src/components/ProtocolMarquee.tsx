/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PROTOCOL_MARQUEE } from '../data/mockData';
import { Shield, CheckCircle, Network, Layers, GitBranch, Cpu, Lock } from 'lucide-react';

export const ProtocolMarquee: React.FC = () => {
  // Double list to make seamless infinite loop
  const list = [...PROTOCOL_MARQUEE, ...PROTOCOL_MARQUEE];

  return (
    <div className="w-full py-4 border-y border-slate-300/80 bg-[#E2E8F0] overflow-hidden select-none relative">
      {/* Left/Right Edge Fades */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#E2E8F0] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#E2E8F0] to-transparent z-10 pointer-events-none" />

      <div className="flex items-center">
        <div className="shrink-0 px-4 flex items-center gap-1.5 text-xs font-mono font-bold text-slate-700 uppercase tracking-widest border-r border-slate-300">
          <Network className="w-3.5 h-3.5 text-cyan-600 animate-pulse" />
          <span>SUPPORTED STANDARDS:</span>
        </div>

        <div className="animate-marquee flex items-center gap-4 px-4">
          {list.map((item, idx) => (
            <div 
              key={`${item.name}-${idx}`}
              className="neu-flat px-3.5 py-1.5 rounded-xl flex items-center gap-2 text-xs text-slate-800 shrink-0 border border-slate-200/80"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_#10B981]"></div>
              <span className="font-semibold">{item.name}</span>
              <span className="font-mono text-[10px] text-slate-500 px-1.5 py-0.5 rounded bg-slate-200/80">
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
